/*
  # Add Pinned Column to News Table

  1. Changes
    - Add `pinned` column to `news` table (boolean, default false)
    - Pinned news will be displayed at the top of the news section

  2. Notes
    - Uses IF NOT EXISTS to prevent errors if column already exists
    - Default value is false (not pinned)
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'news' AND column_name = 'pinned'
  ) THEN
    ALTER TABLE news ADD COLUMN pinned boolean DEFAULT false NOT NULL;
  END IF;
END $$;