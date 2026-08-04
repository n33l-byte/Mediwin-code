#!/usr/bin/env python3
"""Export Mediwin Hospital MongoDB data (appointments, users, login_attempts) to JSON.

Usage:
    /root/.venv/bin/python /app/scripts/backup_mongo.py [output_dir]

Creates <output_dir>/mediwin-backup-<timestamp>/ with one JSON file per collection.
Run monthly (or before any migration) and copy the folder somewhere safe.
"""
import asyncio
import json
import os
import sys
from datetime import datetime, timezone

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv("/app/backend/.env")

COLLECTIONS = ["appointments", "users", "login_attempts"]


async def main():
    out_dir = sys.argv[1] if len(sys.argv) > 1 else "/app/backups"
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    dest = os.path.join(out_dir, f"mediwin-backup-{stamp}")
    os.makedirs(dest, exist_ok=True)

    client = AsyncIOMotorClient(os.environ["MONGO_URL"])
    db = client[os.environ["DB_NAME"]]

    for name in COLLECTIONS:
        docs = await db[name].find({}, {"_id": 0}).to_list(None)
        path = os.path.join(dest, f"{name}.json")
        with open(path, "w", encoding="utf-8") as f:
            json.dump(docs, f, ensure_ascii=False, indent=2, default=str)
        print(f"{name}: {len(docs)} documents -> {path}")

    print(f"\nBackup complete: {dest}")


if __name__ == "__main__":
    asyncio.run(main())
