-- schema.sql
-- One table, because your HW3 feature stores one kind of thing.
-- A second table is ADR-003 territory.
-- update_type and the four columns after it belong to F-06 (docs/DDR-006.md).
-- They are nullable on purpose: rows stored before F-06 have no type, and
-- F-06-7 says those rows stay valid and are not marked incomplete.
CREATE TABLE IF NOT EXISTS entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  chair_name TEXT NOT NULL,
  chair_position TEXT NOT NULL,
  initiative TEXT NOT NULL,
  update_title TEXT NOT NULL,
  event_date TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  status TEXT NOT NULL DEFAULT 'pending',
  update_type TEXT,
  start_time TEXT,
  location TEXT,
  amount TEXT,
  payment_method TEXT,
  attire_details TEXT
);