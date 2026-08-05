# PRD — Dr. Rohit Bhagat · Mediwin Hospital Website

## Original Problem Statement
Build a 4-page website for Dr. Rohit Bhagat (physician & cardiologist, Mediwin Hospital, Raj Nagar, Ghaziabad) using all info from his Google Business listing: 5.0 rating / 202 reviews, address (12/73, Block 12, Raj Nagar, Ghaziabad, UP 201002), phone 089214 93297, open 24 hours, specialities (diabetes, hypertension, heart disease, heart failure, thyroid, infectious diseases, general medicine, preventive cardiology), and patient review quotes.

## User Choices
- Pages: Home, About Doctor, Services/Treatments, Contact
- Appointment booking form (name, phone, date, concern) saved to database
- Design: clean medical white/teal, calm and trustworthy; Awwwards-level motion (kinetic hero, ECG line animation, lenis smooth scroll, editorial marquee, framer-motion reveals)

## User Personas
- Patients in Ghaziabad seeking a cardiologist/physician (often mobile, want to call or book fast)
- Family members researching the doctor's credentials and reviews before booking
- Referring visitors from the Google Business listing

## Architecture
- Frontend: React 19 + react-router-dom 7, Tailwind, framer-motion, lenis, react-fast-marquee, shadcn/ui, sonner. Fonts: Cabinet Grotesk (display) + Manrope (body)
- Backend: FastAPI, MongoDB (motor). Routes: GET /api/, POST /api/appointments, GET /api/appointments
- DB collection: appointments (id uuid, name, phone, date, concern, message, created_at)

## Implemented (2026-08-03)
- 4 routes: / (kinetic hero with masked line reveal, ECG SVG draw animation, parallax portrait, marquee, manifesto chapters, services teaser, reviews, appointment form), /about, /services (bento grid of 9 treatments), /contact (details, form, embedded Google Map)
- Appointment form posts to MongoDB with success/error toasts
- All GMB data integrated: rating, reviews, address, phone, 24-hour hours, specialities, review quotes
- data-testid attributes on all interactive elements

- Floating WhatsApp chat button (wa.me/+918921493297 with prefilled booking message) on all pages (2026-08-03)
- Staff auth (JWT httpOnly cookie, bcrypt, seeded admin) + private /admin login and /admin/dashboard appointments list; GET /api/appointments now protected (2026-08-03)
- Health Tips section on Home — 6 cards repurposed from GMB posts (heart attack signs, cardiac arrest vs heart attack, ECG, cholesterol, daily care) (2026-08-03)
- Authentic details added from doctor directories: 9+ years experience, DMC registration DMCR/6776, OPD timings on Contact page (2026-08-03)
- Real photos: searched eka.care/secondmedic/mediwinhospital.in — no real photo of Dr. Bhagat publicly available (only generic placeholders); stock portraits retained until user uploads real ones
- Real photos FOUND on Practo (2026-08-04): hi-res 1600x1200 scrubs photo now used for hero + about (800x1000 portrait crop) and home teaser (1600x1000 landscape); Mediwin logo on contact page
- Security hardening (2026-08-04): credential rotation (env-only, bcrypt), rate limit 5/min per IP on bookings, JWT jti revocation on logout, EmailStr validation, fail-loud env checks, create-only seed_admin with password-strength enforcement, ruff clean
- CSRF fix (2026-08-04): origin check now allows FRONTEND_URL + Host/X-Forwarded-Host matches (platform proxy rewrites Origin to internal cluster domain); verified booking + login + PATCH via public URL
- FastAPI 0.110.1 → 0.141.1, Starlette 0.37.x → 1.3.1 (patches CVE-2024-47874 multipart DoS); full flow re-verified post-upgrade
- Test data cleaned (2026-08-04): all test appointments deleted, dashboard starts at 0
- Email confirmations (2026-08-04): optional email field on booking form; when staff marks an appointment Confirmed, patient gets a branded confirmation email via Emergent-managed Resend (EMERGENT_EMAIL_KEY in .env, EMAIL_FROM_NAME="Mediwin Hospital"); verified 202 Accepted
- Hospital exterior photo: still unavailable publicly (mediwinhospital.in is a parked domain, Justdial blocks scraping, Practo has logo only) — real Mediwin logo shown on contact page until user uploads a photo
- User-uploaded photos placed (2026-08-04): Instagram award photo (P3C-2024 faculty honour) cropped 4:5 → homepage hero; real Mediwin Hospital exterior photo → contact page
- Staff notifications (2026-08-04): every new appointment request emails the clinic at mediwinhospital@gmail.com (STAFF_NOTIFY_EMAIL in .env); verified 202 Accepted; patient confirmation email on Confirm already live
- Award highlight on About page (2026-08-04): full P3C-2024 faculty honour photo with Recognition caption (EN + HI) after the credentials list
- HOSPITAL REPOSITIONING (2026-08-04): site reframed from single-doctor page to Mediwin Hospital multi-doctor site. Our Doctors section on About page: Dr. Rohit Bhagat (featured, Senior Consultant, 13+ yrs) + Dr. Gunjan Gulati (MS Obs & Gyn, 14 yrs, ₹500, Mon–Fri 10–1 & 3–8, GG initials avatar — no public photo exists). Hospital intro line mentions founder Dr. Vinay Bhagat (retired, NOT listed as doctor). Navbar/Footer brand → Mediwin Hospital; nav "About Doctor" → "About Us"; hero overline/sub mention both doctors; title/meta/Hospital JSON-LD schema with both physicians; Dr. Rohit experience 9+ → 13+ (Practo 13, Lybrate 14). "Dr. Rajesh Kumar" from Practo scrape confirmed NOT affiliated (FAQ author only)
- Google reviews link (2026-08-04): "Read all 202 reviews on Google" button with Google logo in the reviews section, opens the Maps listing (EN + HI)
- Live reviews pipeline (2026-08-04, DORMANT): GET /api/reviews proxies Google Places API (New) when GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID are set in backend/.env; homepage reviews section auto-switches to live reviews (stars, author, relative time, Maps links) and falls back to static quotes otherwise. Needs user's Google API key to activate

## Backlog
- P1: Real doctor/hospital photos from the business (user must upload)
- P1: Health tips/blog section (repurpose GMB posts: heart attack awareness, ECG, cholesterol)
- P2: SEO schema markup (LocalBusiness/Physician), Hindi language toggle, SMS/email confirmation of appointments

## Next Tasks
1. Add WhatsApp floating button (+91 89214 93297)
2. Build simple admin page for appointment list
3. Replace stock portrait with real photos when provided
- Hero headline reworked (2026-08-04): "Your heart, in expert hands." → "Every life, in expert hands." (EN + HI) to cover both departments
- Facilities gallery expanded to 9 photos (2026-08-04): added nursing team, celebrations, patient stories
- Department pages (2026-08-04): /departments/medicine-cardiology (Dr. Rohit, award photo, 9 services, photo gallery) and /departments/gynaecology (Dr. Gunjan, portrait, 6 services, OT/NICU/nursery gallery). Shared config-driven Department.jsx; nav "Departments" dropdown (desktop) + mobile links; Treatments page dept headers cross-link. Fixed i18n.js corruption (duplicated garbage tail truncated)
- Publish-ready closeout (2026-08-04): confirmed fastapi 0.141.1 / starlette 1.3.1 (multipart DoS patched); per-page SEO (title/description/Physician JSON-LD) on both department pages via useSEO hook; sitemap.xml + robots.txt created; full regression pass EN+HI on all 7 pages + mobile — all PASS, zero real console errors
- Final polish (2026-08-04): custom ECG-pulse favicon (.ico + 192px + apple-touch); OG/Twitter card tags with hospital exterior image; branded 404 page (route *); loading splash in index.html; unique useSEO titles on all pages; alt text + footer confirmed already-good
- 5-year stability hardening (2026-08-04): exact version pins (lenis, react-fast-marquee); React ErrorBoundary; dynamic experience year (EXP_START_YEAR=2013); backup/restore scripts (/app/scripts/); comprehensive README.md handoff doc (versions, ops, backups, periodic updates, troubleshooting, platform-migration checklist)
- UI polish pass (2026-08-04): scroll progress bar, navbar shrink-on-scroll, button shine sweeps, card hover shadows
- Post-handoff regression (2026-08-05): full E2E re-verified on live preview — health check, public booking (422 validation on empty), admin login (JWT cookie), /auth/me, protected appointments list, status patch (new→done), logout with server-side token revocation ("Token revoked" confirmed), frontend render (hero, scroll progress, navbar, Departments dropdown, HI toggle, WhatsApp button). Test booking cleaned to "done". Note: appointment status enum is new|confirmed|done only. ALL PASS
- Accessibility + mobile pass (2026-08-05): skip-to-main-content link (EN/HI, #main-content landmark + tabIndex on all 8 pages); keyboard-accessible Departments dropdown (aria-expanded/haspopup/controls, Escape + focus-leave close); mobile menu aria-expanded, dynamic Open/Close aria-label, Escape close, 44px touch targets; prefers-reduced-motion support (MotionConfig reducedMotion="user", Lenis disabled, CSS pauses marquee/kills animations); form a11y (concern label↔select association, autoComplete name/tel/email, inputMode=tel, aria-busy submit); Footer p→h2 headings + footer links now i18n-translated (were hardcoded English); contrast slate-400→500; admin login role="alert" + autoComplete; ScrollProgress aria-hidden; tap-highlight removed. Fixed Hindi typo ft.visit पदारें→पधारें. Testing agent: backend 8/8 pytest, frontend all a11y scenarios PASS, zero horizontal overflow at 375px on all 6 public pages. Regression file: /app/backend/tests/test_backend_a11y_regression.py
- Performance pass (2026-08-05): all 19 images converted to WebP (2.2MB→1.28MB, 41% smaller; .jpg kept only for OG tag), 28 code refs updated; hero preload + fetchpriority="high"; entrance animations sped up ~40% (hero delays 0.25-1.3s→0.12-0.85s, Reveal 0.75→0.5s, WhatsApp 1.6→1.0s); Lenis lerp 0.09→0.14 (tighter scroll). Initial load 943KB→798KB
- Final pre-handoff review (2026-08-05, testing agent iteration_2): backend 8/8 pytest, frontend 100% scenarios — booking on home+contact, auth flow, dashboard actions, EN/HI on all pages, all nav/footer/external links, zero mobile overflow on all 7 routes, WebP verified, 9/9 facilities photos load, design consistency confirmed. Content audit: name/address/phone/doctors consistent across hero/about/contact/footer/schema/sitemap. Fixes applied: removed CSRF-DEBUG2 log spam from server.py (verified 403 still fires on bad origin), added 429-specific rate-limit toast (EN/HI), Hindi ft.visit typo confirmed fixed (पधारें). Dashboard left clean: 9 appts all 'done', 0 pending. GRADE: client-ready
- Security closeout (2026-08-05): (1) JWT confirmed httpOnly+secure+samesite=lax cookie (never localStorage) — no change needed. (2) Security headers middleware on all API responses (HSTS, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy, CSP default-src 'none') + CSP meta tag in index.html (allows self/fonts/Maps/Emergent hosts; unsafe-eval kept for dev preview). (3) EMAIL OTP 2FA on admin login: password → 6-digit code via Resend to STAFF_NOTIFY_EMAIL → verify-otp sets cookie. bcrypt-hashed, 10-min expiry + TTL index (ttl_at), 5 attempts, single-use, wrong codes count toward the 5/15min account lockout, orphan record deleted + 503 on email failure, retry-on-429 backoff (0/3/6s). Frontend two-step AdminLogin (admin-otp-* testids). (4) .env VERIFIED never committed (gitignored via *.env, git log empty, ls-files empty) — safe for GitHub push. Test suite rewritten for OTP flow: 14/14 pytest pass; UI flow verified by testing agent (iteration_3). Helper: /app/scripts/inject_otp.py. README + test_credentials.md updated. Note: Emergent email service rate-limits bursts — transient 503s under heavy automated testing only; real usage unaffected
- 7-doctor multi-specialty expansion (2026-08-05): authoritative roster from hospital WhatsApp. REINSTATED Dr. Vinay Bhagat as ACTIVE Senior Physician (Mon–Sat 10–1 & 6–7) — never remove again. New: src/data/doctors.js (7-doctor roster), DoctorAvatar (initials placeholders VB/AA/IJ/DR/TY for photoless doctors), Doctors grid on /about (7 cards + 24×7 Paediatric/Anaesthesia inpatient note), Specialities section on Home (6 dept links + inpatient tile), 4 NEW department pages (/departments/orthopaedics, /radiology, /ent, /psychiatry — 6 services each, EN+HI), navbar dropdown + mobile menu now 6 dept links, Services page dept pills, medicine-cardiology page extraDoctors strip (Vinay), Gunjan timings corrected to authoritative schedule, schema now 7 physicians under "physician" + 10 medicalSpecialty entries, sitemap 10 URLs, overflow-x:clip fix for mobile. Testing agent iteration_4: 95% → fixed stale schema (parallel-edit race had lost it) + mobile overflow → verified 7 physicians live, 0px overflow. All timings verified exact-match against user's roster. Note: new doctors' degrees/experience intentionally NOT shown (unknown — don't fabricate)
