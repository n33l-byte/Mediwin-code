import asyncio
import logging
import os
import re
import secrets
import time
import uuid
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Annotated
from urllib.parse import urlparse

import bcrypt
import httpx
import jwt
from dotenv import load_dotenv
from fastapi import APIRouter, Depends, FastAPI, HTTPException, Request, Response
from fastapi.responses import JSONResponse
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


class AppointmentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120, pattern=r"^[^<>{}$]+$")
    phone: str = Field(min_length=8, max_length=20, pattern=r"^[0-9+\-\s()]+$")
    date: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")
    concern: str = Field(min_length=2, max_length=80, pattern=r"^[^<>{}$]+$")
    message: str | None = Field(default=None, max_length=1000)
    email: EmailStr | None = None


class Appointment(AppointmentCreate):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"


JWT_ALGORITHM = "HS256"


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def create_access_token(email: str) -> str:
    payload = {"sub": email, "jti": str(uuid.uuid4()), "exp": datetime.now(timezone.utc) + timedelta(hours=12), "type": "access"}
    return jwt.encode(payload, os.environ["JWT_SECRET"], algorithm=JWT_ALGORITHM)


async def get_current_user(request: Request):
    token = request.cookies.get("access_token")
    if not token:
        auth = request.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            token = auth[7:]
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token")
        if await db.revoked_tokens.find_one({"jti": payload.get("jti")}):
            raise HTTPException(status_code=401, detail="Token revoked")
        return {"email": payload["sub"], "role": "admin"}
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


class LoginInput(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


MAX_FAILED_ATTEMPTS = 5
LOCKOUT_MINUTES = 15
OTP_EXPIRY_MINUTES = 10
OTP_MAX_ATTEMPTS = 5


async def check_lockout(identifier: str):
    rec = await db.login_attempts.find_one({"identifier": identifier})
    if rec and rec.get("count", 0) >= MAX_FAILED_ATTEMPTS:
        locked_until = rec.get("locked_until")
        if locked_until and datetime.fromisoformat(locked_until) > datetime.now(timezone.utc):
            raise HTTPException(status_code=429, detail="Too many failed attempts. Try again in 15 minutes.")


async def record_failed_attempt(identifier: str):
    rec = await db.login_attempts.find_one({"identifier": identifier})
    count = (rec.get("count", 0) if rec else 0) + 1
    update = {"count": count}
    if count >= MAX_FAILED_ATTEMPTS:
        update["locked_until"] = (datetime.now(timezone.utc) + timedelta(minutes=LOCKOUT_MINUTES)).isoformat()
    await db.login_attempts.update_one({"identifier": identifier}, {"$set": update}, upsert=True)


async def send_login_otp_email(code: str):
    payload = {
        "to": [os.environ["STAFF_NOTIFY_EMAIL"]],
        "subject": "Staff Login Code — Mediwin Hospital Dashboard",
        "html": f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f7;padding:32px 0;">
<tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,sans-serif;">
<tr><td style="background:#042F2E;padding:24px 32px;">
  <span style="color:#ffffff;font-size:20px;font-weight:bold;">Staff Login Verification</span>
</td></tr>
<tr><td style="padding:32px;font-size:14px;color:#0B1515;line-height:1.8;">
  <p style="margin:0 0 16px;">Someone just entered the correct staff password for the Mediwin Hospital dashboard. Enter this code to finish signing in:</p>
  <p style="margin:0 0 16px;font-size:32px;font-weight:bold;letter-spacing:8px;color:#0F766E;">{code}</p>
  <p style="margin:0;color:#475569;">The code expires in {OTP_EXPIRY_MINUTES} minutes. If this wasn't you, change the staff password immediately.</p>
</td></tr>
<tr><td style="padding:16px 32px;border-top:1px solid #E2E8F0;font-size:12px;color:#94a3b8;">
  Mediwin Hospital · Raj Nagar, Ghaziabad
</td></tr>
</table>
</td></tr></table>""",
        "from_name": os.environ["EMAIL_FROM_NAME"],
    }
    delays = [0, 3, 6]
    last_exc = None
    for attempt, wait in enumerate(delays):
        if wait:
            await asyncio.sleep(wait)
        try:
            async with httpx.AsyncClient(timeout=30) as client:
                resp = await client.post(
                    f"{EMAIL_BASE_URL}/api/v1/email/send",
                    headers={"X-Email-Key": os.environ["EMERGENT_EMAIL_KEY"]},
                    json=payload,
                )
            resp.raise_for_status()
            return
        except Exception as e:
            last_exc = e
            status = getattr(getattr(e, "response", None), "status_code", None)
            if status is not None and status != 429:
                break
    raise last_exc


@api_router.post("/auth/login")
async def login(input: LoginInput, response: Response):
    email = input.email.strip().lower()
    await check_lockout(email)
    admin_email = os.environ["ADMIN_EMAIL"].lower()
    user = await db.users.find_one({"email": admin_email})
    if email != admin_email or not user or not verify_password(input.password, user["password_hash"]):
        await record_failed_attempt(email)
        raise HTTPException(status_code=401, detail="Invalid email or password")
    code = f"{secrets.randbelow(1000000):06d}"
    await db.login_otps.delete_many({"identifier": email})
    await db.login_otps.insert_one({
        "identifier": email,
        "code_hash": hash_password(code),
        "expires_at": (datetime.now(timezone.utc) + timedelta(minutes=OTP_EXPIRY_MINUTES)).isoformat(),
        "ttl_at": datetime.now(timezone.utc) + timedelta(minutes=OTP_EXPIRY_MINUTES),
        "attempts": 0,
    })
    try:
        await send_login_otp_email(code)
    except Exception as e:
        logger.error(f"Login OTP email failed: {e}")
        await db.login_otps.delete_many({"identifier": email})
        raise HTTPException(status_code=503, detail="Could not send the login code. Please try again in a moment.")
    return {"otp_required": True, "email": admin_email}


class OtpInput(BaseModel):
    email: EmailStr
    code: str = Field(min_length=6, max_length=6, pattern=r"^\d{6}$")


@api_router.post("/auth/verify-otp")
async def verify_otp(input: OtpInput, response: Response):
    email = input.email.strip().lower()
    await check_lockout(email)
    rec = await db.login_otps.find_one({"identifier": email})
    if not rec:
        raise HTTPException(status_code=401, detail="No login code requested. Please sign in again.")
    if datetime.fromisoformat(rec["expires_at"]) <= datetime.now(timezone.utc):
        await db.login_otps.delete_one({"identifier": email})
        raise HTTPException(status_code=401, detail="Login code expired. Please sign in again.")
    if rec.get("attempts", 0) >= OTP_MAX_ATTEMPTS:
        await db.login_otps.delete_one({"identifier": email})
        raise HTTPException(status_code=429, detail="Too many incorrect codes. Please sign in again.")
    if not verify_password(input.code, rec["code_hash"]):
        await db.login_otps.update_one({"identifier": email}, {"$inc": {"attempts": 1}})
        await record_failed_attempt(email)
        raise HTTPException(status_code=401, detail="Incorrect code.")
    await db.login_otps.delete_one({"identifier": email})
    await db.login_attempts.delete_one({"identifier": email})
    user = await db.users.find_one({"email": os.environ["ADMIN_EMAIL"].lower()})
    token = create_access_token(email)
    response.set_cookie(key="access_token", value=token, httponly=True, secure=True, samesite="lax", max_age=43200, path="/")
    return {"email": email, "name": (user or {}).get("name", "Clinic Staff"), "role": "admin"}


@api_router.post("/auth/logout")
async def logout(request: Request, response: Response):
    token = request.cookies.get("access_token")
    if token:
        try:
            payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
            if payload.get("jti"):
                await db.revoked_tokens.insert_one({
                    "jti": payload["jti"],
                    "expires_at": datetime.fromtimestamp(payload["exp"], tz=timezone.utc),
                })
        except jwt.InvalidTokenError:
            pass
    response.delete_cookie("access_token", path="/")
    return {"message": "Logged out"}


@api_router.get("/auth/me")
async def me(user: Annotated[dict, Depends(get_current_user)]):
    return user


@api_router.get("/")
async def root():
    return {"message": "Dr Rohit Bhagat — Mediwin Hospital API"}


_rate_bucket = defaultdict(list)


async def appointment_rate_limit(request: Request):
    fwd = request.headers.get("x-forwarded-for", "")
    ip = fwd.split(",")[0].strip() if fwd else (request.client.host if request.client else "unknown")
    now = time.time()
    window = [t for t in _rate_bucket[ip] if now - t < 60]
    if len(window) >= 5:
        raise HTTPException(status_code=429, detail="Too many booking requests. Please try again in a minute.")
    window.append(now)
    _rate_bucket[ip] = window


async def send_staff_notification(appt: Appointment):
    payload = {
        "to": [os.environ["STAFF_NOTIFY_EMAIL"]],
        "subject": f"New Appointment Request — {appt.name} ({appt.concern})",
        "html": f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f7;padding:32px 0;">
<tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,sans-serif;">
<tr><td style="background:#042F2E;padding:24px 32px;">
  <span style="color:#ffffff;font-size:20px;font-weight:bold;">New Appointment Request</span>
</td></tr>
<tr><td style="padding:32px;font-size:14px;color:#0B1515;line-height:2;">
  <strong>Name:</strong> {appt.name}<br/>
  <strong>Phone:</strong> {appt.phone}<br/>
  <strong>Email:</strong> {appt.email or "—"}<br/>
  <strong>Preferred date:</strong> {appt.date}<br/>
  <strong>Concern:</strong> {appt.concern}<br/>
  <strong>Note:</strong> {appt.message or "—"}
</td></tr>
<tr><td style="padding:16px 32px;border-top:1px solid #E2E8F0;font-size:12px;color:#94a3b8;">
  Log in to the staff dashboard to confirm this appointment.
</td></tr>
</table>
</td></tr></table>""",
        "from_name": os.environ["EMAIL_FROM_NAME"],
    }
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": os.environ["EMERGENT_EMAIL_KEY"]},
                json=payload,
            )
        resp.raise_for_status()
        logger.info(f"Staff notification sent for appointment {appt.id}")
    except httpx.HTTPError as e:
        logger.error(f"Staff notification failed for appointment {appt.id}: {e}")


@api_router.post("/appointments", response_model=Appointment, dependencies=[Depends(appointment_rate_limit)])
async def create_appointment(input: AppointmentCreate):
    appt = Appointment(**input.model_dump())
    doc = appt.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.appointments.insert_one(doc)
    await send_staff_notification(appt)
    return appt


@api_router.get("/appointments", response_model=list[Appointment])
async def list_appointments(user: Annotated[dict, Depends(get_current_user)]):
    appts = await db.appointments.find({}, {"_id": 0}).to_list(1000)
    for a in appts:
        if isinstance(a.get('created_at'), str):
            a['created_at'] = datetime.fromisoformat(a['created_at'])
    return appts


@api_router.get("/reviews")
async def google_reviews():
    api_key = os.environ.get("GOOGLE_PLACES_API_KEY")
    place_id = os.environ.get("GOOGLE_PLACE_ID", "").removeprefix("places/")
    if not api_key or not place_id:
        return {"configured": False}
    try:
        async with httpx.AsyncClient(timeout=10) as client:
            resp = await client.get(
                f"https://places.googleapis.com/v1/places/{place_id}",
                params={"languageCode": "en"},
                headers={
                    "X-Goog-Api-Key": api_key,
                    "X-Goog-FieldMask": "id,rating,userRatingCount,reviews,googleMapsUri",
                },
            )
        if resp.status_code >= 400:
            logger.error(f"Places API error: {resp.status_code}")
            return {"configured": False}
        data = resp.json()
        reviews = [
            {
                "author": (r.get("authorAttribution") or {}).get("displayName", "Google user"),
                "rating": r.get("rating"),
                "text": (r.get("text") or {}).get("text", ""),
                "relativeTime": r.get("relativePublishTimeDescription"),
                "uri": r.get("googleMapsUri"),
            }
            for r in data.get("reviews", [])
        ]
        return {
            "configured": True,
            "rating": data.get("rating"),
            "userRatingCount": data.get("userRatingCount"),
            "googleMapsUri": data.get("googleMapsUri"),
            "reviews": reviews,
        }
    except httpx.HTTPError as e:
        logger.error(f"Places API request failed: {e}")
        return {"configured": False}


class StatusUpdate(BaseModel):
    status: str = Field(pattern="^(new|confirmed|done)$")


EMAIL_BASE_URL = "https://integrations.emergentagent.com"


async def send_confirmation_email(appt: dict):
    payload = {
        "to": [appt["email"]],
        "subject": "Appointment Confirmed — Dr. Rohit Bhagat, Mediwin Hospital",
        "html": f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f7;padding:32px 0;">
<tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,sans-serif;">
<tr><td style="background:#042F2E;padding:24px 32px;">
  <span style="color:#ffffff;font-size:20px;font-weight:bold;">Mediwin Hospital</span>
</td></tr>
<tr><td style="padding:32px;">
  <p style="font-size:16px;color:#0B1515;margin:0 0 16px;">Dear {appt['name']},</p>
  <p style="font-size:15px;color:#475569;margin:0 0 24px;">Your appointment with <strong>Dr. Rohit Bhagat</strong> (Physician &amp; Cardiologist) is <strong style="color:#0F766E;">confirmed</strong>.</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F0FDF4;border-radius:8px;">
  <tr><td style="padding:20px 24px;font-size:14px;color:#0B1515;line-height:1.8;">
    <strong>Date:</strong> {appt['date']}<br/>
    <strong>Concern:</strong> {appt['concern']}<br/>
    <strong>Location:</strong> Mediwin Hospital, 12/73, Block 12, Raj Nagar, Ghaziabad, UP 201002<br/>
    <strong>Phone:</strong> +91 89214 93297
  </td></tr></table>
  <p style="font-size:14px;color:#475569;margin:24px 0 0;">Please arrive 10 minutes early. To reschedule, call us anytime — we are open 24 hours.</p>
</td></tr>
<tr><td style="padding:16px 32px;border-top:1px solid #E2E8F0;font-size:12px;color:#94a3b8;">
  Mediwin Hospital · Raj Nagar, Ghaziabad · Open 24 hours
</td></tr>
</table>
</td></tr></table>""",
        "from_name": os.environ["EMAIL_FROM_NAME"],
    }
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            resp = await client.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": os.environ["EMERGENT_EMAIL_KEY"]},
                json=payload,
            )
        resp.raise_for_status()
        logger.info(f"Confirmation email sent to {appt['email']}")
    except httpx.HTTPError as e:
        logger.error(f"Confirmation email failed for {appt['email']}: {e}")


@api_router.patch("/appointments/{appt_id}/status", response_model=Appointment)
async def update_appointment_status(appt_id: str, input: StatusUpdate, user: Annotated[dict, Depends(get_current_user)]):
    res = await db.appointments.find_one_and_update(
        {"id": appt_id}, {"$set": {"status": input.status}}, return_document=True
    )
    if not res:
        raise HTTPException(status_code=404, detail="Appointment not found")
    res.pop("_id", None)
    if isinstance(res.get("created_at"), str):
        res["created_at"] = datetime.fromisoformat(res["created_at"])
    if input.status == "confirmed" and res.get("email"):
        await send_confirmation_email(res)
    return Appointment(**res)


class FestivalNoticeInput(BaseModel):
    enabled: bool
    message_en: str = Field(default="", max_length=300)
    message_hi: str = Field(default="", max_length=300)


@api_router.get("/settings/festival-notice")
async def get_festival_notice():
    doc = await db.settings.find_one({"key": "festival_notice"})
    if not doc or not doc.get("enabled"):
        return {"enabled": False, "message_en": "", "message_hi": ""}
    return {"enabled": True, "message_en": doc.get("message_en", ""), "message_hi": doc.get("message_hi", "")}


@api_router.put("/settings/festival-notice")
async def put_festival_notice(input: FestivalNoticeInput, user: Annotated[dict, Depends(get_current_user)]):
    await db.settings.update_one(
        {"key": "festival_notice"},
        {"$set": {
            "key": "festival_notice",
            "enabled": input.enabled,
            "message_en": input.message_en.strip(),
            "message_hi": input.message_hi.strip(),
            "updated_at": datetime.now(timezone.utc).isoformat(),
        }},
        upsert=True,
    )
    return {"enabled": input.enabled}


app.include_router(api_router)


@app.middleware("http")
async def csrf_origin_check(request: Request, call_next):
    if request.method in ("POST", "PUT", "PATCH", "DELETE"):
        origin = request.headers.get("origin")
        if origin:
            o = origin.rstrip("/")
            origin_host = urlparse(o).netloc
            allowed = os.environ.get("FRONTEND_URL", "http://localhost:3000").rstrip("/")
            host = request.headers.get("host", "")
            fwd_host = request.headers.get("x-forwarded-host", "")
            if o != allowed and origin_host != host and origin_host != fwd_host:
                return JSONResponse(status_code=403, content={"detail": "Forbidden origin"})
    return await call_next(request)


@app.middleware("http")
async def security_headers(request: Request, call_next):
    resp = await call_next(request)
    resp.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    resp.headers["X-Frame-Options"] = "DENY"
    resp.headers["X-Content-Type-Options"] = "nosniff"
    resp.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    resp.headers["Content-Security-Policy"] = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'"
    return resp


app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=[os.environ.get('FRONTEND_URL', 'http://localhost:3000')],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


def validate_password_strength(pw: str):
    if (
        len(pw) < 12
        or not re.search(r"[A-Z]", pw)
        or not re.search(r"[a-z]", pw)
        or not re.search(r"\d", pw)
    ):
        raise RuntimeError("ADMIN_PASSWORD too weak: needs 12+ chars with uppercase, lowercase and a digit")


@app.on_event("startup")
async def seed_admin():
    validate_password_strength(os.environ["ADMIN_PASSWORD"])
    await db.login_attempts.create_index("identifier")
    await db.login_otps.create_index("identifier")
    await db.login_otps.create_index("ttl_at", expireAfterSeconds=0)
    await db.revoked_tokens.create_index("expires_at", expireAfterSeconds=0)
    admin_email = os.environ["ADMIN_EMAIL"].lower()
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one({
            "email": admin_email,
            "password_hash": hash_password(os.environ["ADMIN_PASSWORD"]),
            "name": "Clinic Staff",
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        logger.info("Admin account created from environment credentials")
    else:
        logger.info("Admin account already exists — seed skipped, password untouched")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
