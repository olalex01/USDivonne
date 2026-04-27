/*
  # Create sponsors table

  1. New Tables
    - `sponsors`
      - `id` (uuid, primary key) - Unique identifier for each sponsor
      - `name` (text) - Name of the sponsor
      - `logo_url` (text) - URL to the sponsor's logo image
      - `website_url` (text, nullable) - Optional website URL for the sponsor
      - `display_order` (integer) - Order in which sponsors should be displayed
      - `created_at` (timestamptz) - Timestamp when the sponsor was added
      - `updated_at` (timestamptz) - Timestamp when the sponsor was last updated

  2. Security
    - Enable RLS on `sponsors` table
    - Add policy for public read access (sponsors visible to everyone)
    - Add policy for authenticated users to insert sponsors
    - Add policy for authenticated users to update sponsors
    - Add policy for authenticated users to delete sponsors
*/

CREATE TABLE IF NOT EXISTS sponsors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  logo_url text NOT NULL,
  website_url text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Sponsors are viewable by everyone"
  ON sponsors FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert sponsors"
  ON sponsors FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update sponsors"
  ON sponsors FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete sponsors"
  ON sponsors FOR DELETE
  TO authenticated
  USING (true);