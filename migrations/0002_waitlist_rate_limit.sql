CREATE TABLE IF NOT EXISTS waitlist_rate_limit (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  minute INTEGER NOT NULL,
  attempts INTEGER NOT NULL CHECK (attempts > 0)
);
