/*
  # Create match results table

  1. New Tables
    - `match_results`
      - `id` (uuid, primary key)
      - `team_id` (uuid, foreign key to teams table)
      - `is_home` (boolean) - true if home game, false if away game
      - `opponent` (text) - name of the opposing team
      - `score_team` (integer) - goals scored by the team
      - `score_opponent` (integer) - goals scored by the opponent
      - `match_date` (date) - date of the match
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
  
  2. Security
    - Enable RLS on `match_results` table
    - Add policies for public read access
    - Add policies for authenticated users to manage results
*/

CREATE TABLE IF NOT EXISTS match_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
  is_home boolean NOT NULL,
  opponent text NOT NULL,
  score_team integer NOT NULL,
  score_opponent integer NOT NULL,
  match_date date NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE match_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read match results"
  ON match_results FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert match results"
  ON match_results FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update match results"
  ON match_results FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete match results"
  ON match_results FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_match_results_team_id ON match_results(team_id);
CREATE INDEX IF NOT EXISTS idx_match_results_match_date ON match_results(match_date DESC);
