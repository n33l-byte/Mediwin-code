"""Backend regression for Mediwin Hospital - covers appointments CRUD + admin auth + status transitions."""
import os
import re
import time
import json
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://cardiac-ghaziabad.preview.emergentagent.com').rstrip('/')

# Load admin password from backend .env, stripping surrounding quotes
def _load_admin_password():
    with open('/app/backend/.env') as f:
        for line in f:
            if line.startswith('ADMIN_PASSWORD'):
                val = line.split('=', 1)[1].strip()
                if val.startswith('"') and val.endswith('"'):
                    val = val[1:-1]
                elif val.startswith("'") and val.endswith("'"):
                    val = val[1:-1]
                return val
    return None

ADMIN_EMAIL = "staff@mediwinhospital.in"
ADMIN_PASSWORD = _load_admin_password()


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_session(session):
    r = session.post(f"{BASE_URL}/api/auth/login",
                     json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Admin login failed: {r.status_code} {r.text}"
    return session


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


def test_admin_login_wrong_password(session):
    r = session.post(f"{BASE_URL}/api/auth/login",
                     json={"email": ADMIN_EMAIL, "password": "wrong-password-xyz"})
    assert r.status_code in (401, 403), f"Expected 401/403, got {r.status_code}"


def test_admin_login_success_and_me(admin_session):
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


def test_logout(admin_session):
    r = admin_session.post(f"{BASE_URL}/api/auth/logout")
    assert r.status_code in (200, 204)
    # After logout, /me should fail
    r2 = admin_session.get(f"{BASE_URL}/api/auth/me")
    assert r2.status_code in (401, 403)
