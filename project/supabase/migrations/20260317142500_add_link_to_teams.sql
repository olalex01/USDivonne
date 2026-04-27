/*
  # Add link column to teams table

  1. Changes
    - Add `link` column to `teams` table
      - `link` (text, nullable) - URL to the team's results page
  
  2. Notes
    - The link field is optional and can store direct links to team results pages
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'teams' AND column_name = 'link'
  ) THEN
    ALTER TABLE teams ADD COLUMN link text;
  END IF;
END $$;
