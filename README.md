# Mediwin Hospital — Website Handoff Guide

Multi-speciality hospital website for Mediwin Hospital, Raj Nagar, Ghaziabad.
Doctors: Dr. Rohit Bhagat (Medicine & Cardiology) and Dr. Gunjan Gulati (Gynaecology & Women's Health).

---

## 1. Runtime Requirements

| Component | Version | Notes |
|---|---|---|
| Node.js | v20.20.2 | Frontend (React 19, Create React App 5.0.1) |
| Python | 3.11.15 | Backend (FastAPI 0.141.1, Starlette 1.3.1) |
| MongoDB | local instance | via `MONGO_URL` in `backend/.env` |

All frontend dependencies are pinned to exact versions in `package.json` (no `^`/`~` ranges).
All backend dependencies are pinned in `requirements.txt` (`pip freeze` output).

**Known deprecation:** Create React App (`react-scripts` 5.0.1) is no longer actively maintained by Meta. It is stable and works, but if the build tooling ever needs modernising (years from now), migrate the frontend to Vite — the React code itself needs no changes.

## 2. Day-to-Day Operations

### Admin dashboard (appointments)
- URL: `/admin` → login → `/admin/dashboard`
- Email: `staff@mediwinhospital.in`
- Password: stored ONLY in `backend/.env` as `ADMIN_PASSWORD` (never in code/chat)
- TWO-STEP LOGIN (added 2026-08-05): after the correct password, a 6-digit code is emailed to the clinic inbox (`STAFF_NOTIFY_EMAIL` = mediwinhospital@gmail.com). Enter it within 10 minutes to finish signing in. Codes are single-use, max 5 wrong tries. Re-submitting the password sends a fresh code. Refreshing the page mid-login just means starting over (a new code is sent).
- Note: the email service rate-limits bursts — if login says "Could not send the login code", wait a few minutes and try again. Normal daily use will never hit this.
- Staff can mark requests **Confirmed** (sends the patient a confirmation email) or **Done**

### Updating doctor info
- All text lives in ONE file: `frontend/src/i18n.js` (English + Hindi, key-value pairs)
- Doctor photos live in `frontend/public/images/` — replace the file keeping the same name and it updates everywhere

### Rotating the admin password
1. Set a new `ADMIN_PASSWORD` in `backend/.env` (12+ chars, upper, lower, digit — enforced at startup)
2. Update the hash in the database (one-time):
   ```bash
   /root/.venv/bin/python -c "
   import os, bcrypt, asyncio
   from motor.motor_asyncio import AsyncIOMotorClient
   from dotenv import load_dotenv
   load_dotenv('/app/backend/.env')
   async def m():
       c = AsyncIOMotorClient(os.environ['MONGO_URL']); db = c[os.environ['DB_NAME']]
       h = bcrypt.hashpw(os.environ['ADMIN_PASSWORD'].encode(), bcrypt.gensalt()).decode()
       await db.users.update_one({'email': os.environ['ADMIN_EMAIL'].lower()}, {'\$set': {'password_hash': h}})
       print('done')
   asyncio.run(m())"
   ```
3. Restart backend: `sudo supervisorctl restart backend`

### Email notifications
- Powered by Emergent-managed email (Resend). Config in `backend/.env`:
  - `EMERGENT_EMAIL_KEY` — the email service key
  - `EMAIL_FROM_NAME` — sender name ("Mediwin Hospital")
  - `STAFF_NOTIFY_EMAIL` — clinic inbox that receives new-booking alerts (currently mediwinhospital@gmail.com)
- Patient confirmation emails send automatically when staff marks an appointment **Confirmed**

## 3. Backups (IMPORTANT — read before any migration)

The database holds all appointment requests and the admin account. **It does not survive an environment reset.**

Export (run monthly, copy the output somewhere safe):
```bash
/root/.venv/bin/python /app/scripts/backup_mongo.py
# -> /app/backups/mediwin-backup-<timestamp>/ (appointments.json, users.json, login_attempts.json)
```

Restore (on a fresh environment):
```bash
/root/.venv/bin/python /app/scripts/restore_mongo.py /app/backups/mediwin-backup-<timestamp>
```

## 4. Things to Update Periodically

| Item | Where | Frequency |
|---|---|---|
| Copyright year | automatic (`new Date().getFullYear()`) | never |
| Dr. Rohit's experience ("13+") | automatic — computed from `EXP_START_YEAR = 2013` in `About.jsx` | never |
| Experience text in sentences (`doc.rohitExp`, `doc.gunjanExp`) | `i18n.js` | yearly |
| Google review count ("202 reviews", "5.0") | `i18n.js` (`rev.count`, hero rating) | every few months (or activate live reviews — see below) |
| OPD timings / fees | `i18n.js` (`ct.opd`, `doc.gunjanFee`) | when they change |
| Preview URL in `sitemap.xml`, `robots.txt`, `og:image` | `frontend/public/` | once, when a custom domain goes live |

**Live Google reviews (optional):** the site auto-switches to live reviews if `GOOGLE_PLACES_API_KEY` + `GOOGLE_PLACE_ID` are set in `backend/.env` (needs a billing-enabled Google Cloud project with "Places API (New)").

## 5. Troubleshooting

| Symptom | Fix |
|---|---|
| Site down / white page | `sudo supervisorctl status` → restart `frontend` and `backend`; check logs at `/var/log/supervisor/` |
| Booking form fails | Check backend log; verify `FRONTEND_URL` in `backend/.env` matches the site's public domain exactly |
| Staff can't log in | Verify password in `backend/.env`; after 5 wrong attempts there's a 15-min lockout (wait, or delete the `login_attempts` collection) |
| Emails not sending | Check backend log for "email failed"; verify `EMERGENT_EMAIL_KEY` is set |
| Backend won't start after .env edit | Startup fails loudly on missing/weak env vars — read the error in `/var/log/supervisor/backend.err.log` |

## 6. Platform Dependencies (migration checklist)

Tightly coupled to Emergent hosting — change these if migrating elsewhere:

1. **`EMERGENT_EMAIL_KEY`** — emails go through Emergent's managed email proxy. On independent hosting, replace with a direct Resend/SendGrid/SES integration (code is isolated in `send_confirmation_email` / `send_staff_notification` in `server.py`)
2. **`REACT_APP_BACKEND_URL`** (frontend/.env) and **`FRONTEND_URL`** (backend/.env) — point to the new domain
3. **Hardcoded preview URL** in `sitemap.xml`, `robots.txt`, and `og:image` meta tag
4. **`MONGO_URL`** — local MongoDB; migrate to MongoDB Atlas or self-hosted and update
5. **`index.html`** contains Emergent's analytics script (`emergent-main.js`) and PostHog — remove if unwanted
6. **Supervisor process management** — on your own server, replace with systemd/pm2/docker
7. **`litellm` in requirements.txt** — pinned to an Emergent-internal wheel URL; only needed for Emergent LLM features (this site doesn't use them — safe to drop on migration)

## 7. Architecture Quick Reference

- **Frontend:** React 19 + Tailwind + framer-motion + lenis, bilingual (EN/HI via `i18n.js`), pages: Home, About Us, Treatments, 2 department pages, Contact, Admin (login + dashboard), 404
- **Backend:** single-file FastAPI (`backend/server.py`) — appointments (public booking, rate-limited 5/min/IP), JWT cookie auth (12h, bcrypt, brute-force lockout, token revocation on logout), email hooks
- **DB collections:** `appointments`, `users`, `login_attempts`, `login_otps`, `revoked_tokens`
