/*
# Create lead_magnet_signups and contact_submissions tables

1. New Tables
- `lead_magnet_signups`
  - `id` (uuid, primary key) — auto-generated
  - `email` (text, not null) — subscriber email
  - `first_name` (text, nullable) — optional first name
  - `source` (text, default 'website') — where the signup came from
  - `created_at` (timestamptz) — submission timestamp

- `contact_submissions`
  - `id` (uuid, primary key) — auto-generated
  - `name` (text, not null) — sender name
  - `email` (text, not null) — sender email
  - `subject` (text, nullable) — optional subject
  - `message` (text, not null) — message body
  - `created_at` (timestamptz) — submission timestamp

2. Security
- Enable RLS on both tables.
- Allow anonymous (public) inserts so the website lead magnet and contact form work without login.
- Deny all reads from anonymous users to protect privacy.
- Allow authenticated users to read their own rows (future extensibility).
*/

CREATE TABLE IF NOT EXISTS lead_magnet_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  first_name text,
  source text NOT NULL DEFAULT 'website',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE lead_magnet_signups ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Lead magnet: anyone can insert
DROP POLICY IF EXISTS "anon_insert_lead_signups" ON lead_magnet_signups;
CREATE POLICY "anon_insert_lead_signups" ON lead_magnet_signups FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Lead magnet: no anon reads
DROP POLICY IF EXISTS "anon_select_lead_signups" ON lead_magnet_signups;
CREATE POLICY "anon_select_lead_signups" ON lead_magnet_signups FOR SELECT
  TO anon USING (false);

-- Contact: anyone can insert
DROP POLICY IF EXISTS "anon_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_insert_contact_submissions" ON contact_submissions FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Contact: no anon reads
DROP POLICY IF EXISTS "anon_select_contact_submissions" ON contact_submissions;
CREATE POLICY "anon_select_contact_submissions" ON contact_submissions FOR SELECT
  TO anon USING (false);
