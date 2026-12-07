import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { env } from "@/lib/env";

// One connection per process. Kept on globalThis so dev-mode reloads and the
// background scheduler share it instead of opening new handles.
const g = globalThis as unknown as { __outreachDb?: DatabaseSync };

export function db(): DatabaseSync {
  if (g.__outreachDb) return g.__outreachDb;
  const file = path.resolve(process.cwd(), env.dbPath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const conn = new DatabaseSync(file);
  conn.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
  migrate(conn);
  g.__outreachDb = conn;
  return conn;
}

function migrate(conn: DatabaseSync) {
  conn.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      brand         TEXT NOT NULL,
      contact_name  TEXT,
      email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
      website       TEXT,
      niche         TEXT,
      personal_note TEXT,
      source        TEXT,
      kind          TEXT NOT NULL DEFAULT 'outbound',
      status        TEXT NOT NULL DEFAULT 'new',
      step          INTEGER NOT NULL DEFAULT 0,
      next_send_at  TEXT,
      last_sent_at  TEXT,
      replied_at    TEXT,
      reply_snippet TEXT,
      notes         TEXT,
      created_at    TEXT NOT NULL,
      updated_at    TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS leads_status ON leads(status);

    CREATE TABLE IF NOT EXISTS messages (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      lead_id     INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
      direction   TEXT NOT NULL,           -- out | in
      step        INTEGER,
      subject     TEXT,
      body        TEXT,
      message_id  TEXT,
      status      TEXT NOT NULL,           -- sent | failed | reply | bounce | auto
      error       TEXT,
      created_at  TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS messages_lead ON messages(lead_id);
    CREATE INDEX IF NOT EXISTS messages_mid ON messages(message_id);

    CREATE TABLE IF NOT EXISTS settings (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS events (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      level      TEXT NOT NULL,            -- info | warn | error
      text       TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
}

export const nowIso = () => new Date().toISOString();

export function logEvent(level: "info" | "warn" | "error", text: string) {
  db().prepare("INSERT INTO events (level, text, created_at) VALUES (?, ?, ?)").run(level, text, nowIso());
  // Keep the log from growing forever.
  db().prepare("DELETE FROM events WHERE id NOT IN (SELECT id FROM events ORDER BY id DESC LIMIT 500)").run();
}
