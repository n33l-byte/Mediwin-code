#!/usr/bin/env python3
"""Restore a backup created by backup_mongo.py.

Usage:
    /root/.venv/bin/python /app/scripts/restore_mongo.py /app/backups/mediwin-backup-<timestamp>

WARNING: inserts documents into the live database. Existing appointments are
not deleted first — run on an empty database or deduplicate manually.
"""
import asyncio
import json
import os
import sys

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv("/app/backend/.env")


async def main():
    src = sys.argv[1]
    client = AsyncIOMotorClient(os.environ["MONGO_URL"])
    db = client[os.environ["DB_NAME"]]

    for fname in os.listdir(src):
        if not fname.endswith(".json"):
            continue
        name = fname[:-5]
        docs = json.load(open(os.path.join(src, fname), encoding="utf-8"))
        if docs:
            await db[name].insert_many(docs)
        print(f"{name}: restored {len(docs)} documents")

    print("Restore complete.")


if __name__ == "__main__":
    asyncio.run(main())
