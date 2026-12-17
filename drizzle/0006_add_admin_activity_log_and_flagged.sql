CREATE TABLE IF NOT EXISTS admin_activity_log (
	id text PRIMARY KEY NOT NULL,
	admin_name text NOT NULL,
	action text NOT NULL,
	target_type text NOT NULL,
	target_id text NOT NULL,
	detail text,
	created_at timestamp DEFAULT now() NOT NULL
);
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS flagged boolean DEFAULT false NOT NULL;
