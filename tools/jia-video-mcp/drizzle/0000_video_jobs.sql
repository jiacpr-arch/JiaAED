CREATE TABLE video_jobs (
  id TEXT PRIMARY KEY NOT NULL,
  owner TEXT NOT NULL,
  request_json TEXT NOT NULL,
  duration INTEGER NOT NULL,
  input_seconds INTEGER NOT NULL DEFAULT 0,
  cost_cents INTEGER NOT NULL,
  state TEXT NOT NULL DEFAULT 'quoted',
  month TEXT,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  provider_id TEXT,
  provider_status TEXT,
  archived INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX video_jobs_owner_created ON video_jobs(owner, created_at DESC);
--> statement-breakpoint
CREATE INDEX video_jobs_month_state ON video_jobs(month, state);
