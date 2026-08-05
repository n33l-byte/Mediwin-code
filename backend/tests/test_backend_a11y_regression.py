"""Backend regression for Mediwin Hospital - covers OTP-based admin auth (Aug 2026),
appointments CRUD, admin auth negative cases, status transitions, security headers."""
import os
from datetime import datetime, timedelta, timezone

import bcrypt
import pymongo
import pytest
import requests

BASE_URL = os.environ['REACT_APP_BACKEND_URL'].rstrip('/')

# ---------- Env loading helpers ----------
def _load_env_value(key):
    with open('/app/backend/.env') as f:
        for line in f:
            if line.startswith(f'{key}='):
                val = line.split('=', 1)[1].strip()
                if (val.startswith('"') and val.endswith('"')) or (val.startswith("'") and val.endswith("'")):
                    val = val[1:-1]
                return val
    return None

ADMIN_EMAIL = "staff@mediwinhospital.in"
ADMIN_PASSWORD = _load_env_value("ADMIN_PASSWORD")
MONGO_URL = _load_env_value("MONGO_URL")
DB_NAME = _load_env_value("DB_NAME")
KNOWN_OTP = "424242"

FRONTEND_URL = _load_env_value("FRONTEND_URL") or BASE_URL


# ---------- OTP injection helper ----------
def _inject_otp(code=KNOWN_OTP, expires_minutes=10, attempts=0):
    mc = pymongo.MongoClient(MONGO_URL)
    coll = mc[DB_NAME].login_otps
    coll.replace_one(
        {"identifier": ADMIN_EMAIL},
        {
            "identifier": ADMIN_EMAIL,
            "code_hash": bcrypt.hashpw(code.encode(), bcrypt.gensalt()).decode(),
            "expires_at": (datetime.now(timezone.utc) + timedelta(minutes=expires_minutes)).isoformat(),
            "attempts": attempts,
        },
        upsert=True,
    )
    mc.close()


def _clear_login_attempts():
    mc = pymongo.MongoClient(MONGO_URL)
    mc[DB_NAME].login_attempts.delete_many({"identifier": ADMIN_EMAIL})
    mc.close()


# ---------- Fixtures ----------
@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({
        "Content-Type": "application/json",
        "Origin": FRONTEND_URL,
    })
    return s


@pytest.fixture(scope="session")
def admin_session(session):
    """Complete OTP-based login: password -> inject known OTP -> verify-otp."""
    _clear_login_attempts()
    r = session.post(f"{BASE_URL}/api/auth/login",
                     json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Login step 1 failed: {r.status_code} {r.text}"
    body = r.json()
    assert body.get("otp_required") is True
    # cookie should NOT be set at this stage
    assert "access_token" not in session.cookies

    _inject_otp(KNOWN_OTP)
    r2 = session.post(f"{BASE_URL}/api/auth/verify-otp",
                      json={"email": ADMIN_EMAIL, "code": KNOWN_OTP})
    assert r2.status_code == 200, f"verify-otp failed: {r2.status_code} {r2.text}"
    assert "access_token" in session.cookies, "JWT cookie not set after OTP verify"
    return session


# ---------- Appointments (public) ----------
def test_public_appointments_post_creates_booking(session):
    payload = {
        "name": "TEST_A11y User",
        "phone": "9999900001",
        "email": "test_a11y@example.com",
        "date": "2026-12-31",
        "concern": "General Consultation",
        "message": "Regression test booking"
    }
    r = session.post(f"{BASE_URL}/api/appointments", json=payload)
    assert r.status_code in (200, 201), f"{r.status_code} {r.text}"
    data = r.json()
    assert data.get("name") == payload["name"]
    assert "id" in data
    pytest.appointment_id = data["id"]


# ---------- Auth: negative & OTP flow ----------
def test_admin_login_wrong_password(session):
    r = session.post(f"{BASE_URL}/api/auth/login",
                     json={"email": ADMIN_EMAIL, "password": "wrong-password-xyz"})
    assert r.status_code in (401, 403), f"Expected 401/403, got {r.status_code}"


def test_login_correct_password_returns_otp_required_no_cookie():
    """Fresh session — correct password should return otp_required and NO cookie."""
    _clear_login_attempts()
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "Origin": FRONTEND_URL})
    r = s.post(f"{BASE_URL}/api/auth/login",
               json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, r.text
    assert r.json().get("otp_required") is True
    assert "access_token" not in s.cookies


def test_verify_otp_wrong_code_returns_401():
    """Inject a known OTP then submit a wrong one — expect 401."""
    _clear_login_attempts()
    _inject_otp(KNOWN_OTP)
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "Origin": FRONTEND_URL})
    r = s.post(f"{BASE_URL}/api/auth/verify-otp",
               json={"email": ADMIN_EMAIL, "code": "000000"})
    assert r.status_code == 401, f"Expected 401, got {r.status_code}: {r.text}"


def test_verify_otp_bad_format_returns_422():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "Origin": FRONTEND_URL})
    r = s.post(f"{BASE_URL}/api/auth/verify-otp",
               json={"email": ADMIN_EMAIL, "code": "abc"})
    assert r.status_code == 422, f"Expected 422, got {r.status_code}"


def test_verify_otp_single_use():
    """A successful OTP verify must invalidate the code (second use → 401)."""
    _clear_login_attempts()
    _inject_otp(KNOWN_OTP)
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "Origin": FRONTEND_URL})
    r1 = s.post(f"{BASE_URL}/api/auth/verify-otp",
                json={"email": ADMIN_EMAIL, "code": KNOWN_OTP})
    assert r1.status_code == 200, r1.text
    # Second attempt with same code — should now fail (record removed)
    s2 = requests.Session()
    s2.headers.update({"Content-Type": "application/json", "Origin": FRONTEND_URL})
    r2 = s2.post(f"{BASE_URL}/api/auth/verify-otp",
                 json={"email": ADMIN_EMAIL, "code": KNOWN_OTP})
    assert r2.status_code == 401, f"Expected 401 on reuse, got {r2.status_code}"


# ---------- Authenticated endpoints ----------
def test_admin_me_after_otp(admin_session):
    r = admin_session.get(f"{BASE_URL}/api/auth/me")
    assert r.status_code == 200
    data = r.json()
    assert data.get("email") == ADMIN_EMAIL


def test_admin_list_appointments_contains_created(admin_session):
    r = admin_session.get(f"{BASE_URL}/api/appointments")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    ids = [i.get("id") for i in items]
    assert getattr(pytest, "appointment_id", None) in ids


def test_patch_status_new_to_confirmed(admin_session):
    aid = pytest.appointment_id
    r = admin_session.patch(f"{BASE_URL}/api/appointments/{aid}/status",
                            json={"status": "confirmed"})
    assert r.status_code == 200, r.text
    assert r.json().get("status") == "confirmed"


def test_patch_status_confirmed_to_done(admin_session):
    aid = pytest.appointment_id
    r = admin_session.patch(f"{BASE_URL}/api/appointments/{aid}/status",
                            json={"status": "done"})
    assert r.status_code == 200, r.text
    assert r.json().get("status") == "done"


def test_patch_status_rejects_cancelled(admin_session):
    aid = pytest.appointment_id
    r = admin_session.patch(f"{BASE_URL}/api/appointments/{aid}/status",
                            json={"status": "cancelled"})
    assert r.status_code == 422, f"Expected 422, got {r.status_code}: {r.text}"


# ---------- Security headers ----------
def test_security_headers_on_get():
    r = requests.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    h = {k.lower(): v for k, v in r.headers.items()}
    assert "strict-transport-security" in h
    assert h.get("x-frame-options", "").upper() == "DENY"
    assert h.get("x-content-type-options", "").lower() == "nosniff"
    assert "referrer-policy" in h
    assert "content-security-policy" in h


def test_security_headers_on_post():
    r = requests.post(
        f"{BASE_URL}/api/appointments",
        json={
            "name": "TEST_SecHdr", "phone": "9999900002",
            "email": "test_hdr@example.com", "date": "2026-12-31",
            "concern": "General Consultation", "message": "hdr check"
        },
        headers={"Origin": FRONTEND_URL},
    )
    assert r.status_code in (200, 201, 429), r.text
    h = {k.lower(): v for k, v in r.headers.items()}
    assert "content-security-policy" in h
    assert h.get("x-frame-options", "").upper() == "DENY"
    assert h.get("x-content-type-options", "").lower() == "nosniff"


# ---------- Logout (run last) ----------
def test_zzz_logout(admin_session):
    r = admin_session.post(f"{BASE_URL}/api/auth/logout")
    assert r.status_code in (200, 204)
    r2 = admin_session.get(f"{BASE_URL}/api/auth/me")
    assert r2.status_code in (401, 403)
