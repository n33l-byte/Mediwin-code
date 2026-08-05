import sys
import pymongo
import bcrypt
from datetime import datetime, timedelta, timezone

code = sys.argv[1] if len(sys.argv) > 1 else "424242"
email = "staff@mediwinhospital.in"
c = pymongo.MongoClient("mongodb://localhost:27017")["test_database"]
c.login_otps.replace_one(
    {"identifier": email},
    {
        "identifier": email,
        "code_hash": bcrypt.hashpw(code.encode(), bcrypt.gensalt()).decode(),
        "expires_at": (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat(),
        "attempts": 0,
    },
    upsert=True,
)
c.login_attempts.delete_many({"identifier": email})
print("injected")
