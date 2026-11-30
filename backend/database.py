
import os
import sqlite3
from pathlib import Path

DB_PATH = os.getenv(
    "DATABASE_PATH",
    str(Path(__file__).parent / "mistakes.db")
)


def create_table():
    connection = sqlite3.connect(DB_PATH)

    connection.execute("""
        CREATE TABLE IF NOT EXISTS mistakes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            topic TEXT NOT NULL,
            type TEXT NOT NULL,
            description TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    """)

    connection.commit()
    connection.close()


def save_mistake(topic, mistake_type, description):
    connection = sqlite3.connect(DB_PATH)

    connection.execute("""
        INSERT INTO mistakes
        (topic, type, description)
        VALUES (?, ?, ?)
    """, (topic, mistake_type, description))

    connection.commit()
    connection.close()


def get_mistakes():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row

    rows = connection.execute("""
        SELECT * FROM mistakes
        ORDER BY id DESC
    """).fetchall()

    mistakes = []

    for row in rows:
        mistakes.append(dict(row))

    connection.close()

    return mistakes


def clear_mistakes():
    connection = sqlite3.connect(DB_PATH)

    connection.execute("DELETE FROM mistakes")

    connection.commit()
    connection.close()
