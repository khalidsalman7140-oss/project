/*
# OFUQ Smart Building — live classroom session sync

1. Purpose
Enables REAL cross-device student participation: students scan a QR code on
their phone, join the classroom session, and every action they take (toggling
lights, adjusting HVAC, sending readings, spotting faults) is stored in the
database and appears instantly on the instructor's dashboard via realtime.

2. New Tables
- `session_students`: one row per joined student.
  - `id` (uuid, primary key, default generated)
  - `session_code` (text, not null) — the room code students join with
  - `name` (text, not null) — student display name
  - `points` (integer, default 0) — gamification points
  - `joined_at` (timestamptz, default now())
  - `last_seen` (timestamptz, default now())
- `session_actions`: one row per student action, broadcast to all screens.
  - `id` (uuid, primary key, default generated)
  - `session_code` (text, not null)
  - `student_name` (text, not null)
  - `action` (text, not null) — human-readable Arabic description
  - `detail` (text, default '') — optional device/value detail
  - `points` (integer, default 0)
  - `created_at` (timestamptz, default now())

3. Security
- RLS enabled on both tables.
- This is a deliberately shared, no-auth classroom app: policies allow
  anon + authenticated CRUD scoped to nothing sensitive (student-chosen
  display names only, no accounts, no personal data).
- Grants: SELECT, INSERT, UPDATE, DELETE on both tables to anon + authenticated.

4. Notes
- No user_id columns: joining requires only a name, per the app design.
- Frontend subscribes with supabase realtime to show changes live.
*/

CREATE TABLE IF NOT EXISTS session_students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_code text NOT NULL,
  name text NOT NULL,
  points integer NOT NULL DEFAULT 0,
  joined_at timestamptz NOT NULL DEFAULT now(),
  last_seen timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS session_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_code text NOT NULL,
  student_name text NOT NULL,
  action text NOT NULL,
  detail text NOT NULL DEFAULT '',
  points integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_session_students_code ON session_students (session_code);
CREATE INDEX IF NOT EXISTS idx_session_actions_code ON session_actions (session_code, created_at DESC);

ALTER TABLE session_students ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_actions ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON session_students TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON session_actions TO anon, authenticated;

DROP POLICY IF EXISTS "students readable" ON session_students;
CREATE POLICY "students readable" ON session_students FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "students insertable" ON session_students;
CREATE POLICY "students insertable" ON session_students FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "students updatable" ON session_students;
CREATE POLICY "students updatable" ON session_students FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "students deletable" ON session_students;
CREATE POLICY "students deletable" ON session_students FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "actions readable" ON session_actions;
CREATE POLICY "actions readable" ON session_actions FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "actions insertable" ON session_actions;
CREATE POLICY "actions insertable" ON session_actions FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "actions updatable" ON session_actions;
CREATE POLICY "actions updatable" ON session_actions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "actions deletable" ON session_actions;
CREATE POLICY "actions deletable" ON session_actions FOR DELETE TO anon, authenticated USING (true);
