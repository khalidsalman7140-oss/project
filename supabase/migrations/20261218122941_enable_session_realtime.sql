/*
# Enable realtime broadcast for session tables

1. Purpose
Student actions must appear instantly on the instructor dashboard.
Supabase realtime `postgres_changes` only delivers events for tables
added to the `supabase_realtime` publication. This migration adds
both session tables to that publication.

2. Changes
- Adds `session_students` and `session_actions` to publication `supabase_realtime`
  (idempotent via DO block checks).

3. Security
- No policy changes; RLS stays as applied in create_session_tables.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'session_students'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE session_students;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'session_actions'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE session_actions;
  END IF;
END $$;
