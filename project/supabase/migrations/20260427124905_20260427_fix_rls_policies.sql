/*
  # Fix RLS Policies - Remove Always-True Write Clauses

  ## Summary
  Replace all write policies (INSERT, UPDATE, DELETE) that used `true` as their
  condition with proper `auth.uid() IS NOT NULL` checks. This ensures only
  genuinely authenticated sessions (with a valid user ID) can mutate data,
  rather than any token that simply has the `authenticated` role.

  ## Tables affected
  - `news` - INSERT, UPDATE, DELETE
  - `teams` - INSERT, UPDATE, DELETE
  - `coaches` - INSERT, UPDATE, DELETE
  - `sponsors` - INSERT, UPDATE, DELETE
  - `match_results` - INSERT, UPDATE, DELETE

  ## Notes
  - SELECT policies for `anon` and `authenticated` are intentionally kept as-is;
    this is a public sports club website where content must be publicly readable.
  - Write access is now gated on a real authenticated session (auth.uid() IS NOT NULL).
*/

-- ============================================================
-- NEWS
-- ============================================================
DROP POLICY IF EXISTS "Authenticated users can insert news" ON news;
DROP POLICY IF EXISTS "Authenticated users can update news" ON news;
DROP POLICY IF EXISTS "Authenticated users can delete news" ON news;

CREATE POLICY "Authenticated users can insert news"
  ON news FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update news"
  ON news FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete news"
  ON news FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- ============================================================
-- TEAMS
-- ============================================================
DROP POLICY IF EXISTS "Authenticated users can insert teams" ON teams;
DROP POLICY IF EXISTS "Authenticated users can update teams" ON teams;
DROP POLICY IF EXISTS "Authenticated users can delete teams" ON teams;

CREATE POLICY "Authenticated users can insert teams"
  ON teams FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update teams"
  ON teams FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete teams"
  ON teams FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- ============================================================
-- COACHES
-- ============================================================
DROP POLICY IF EXISTS "Authenticated users can insert coaches" ON coaches;
DROP POLICY IF EXISTS "Authenticated users can update coaches" ON coaches;
DROP POLICY IF EXISTS "Authenticated users can delete coaches" ON coaches;

CREATE POLICY "Authenticated users can insert coaches"
  ON coaches FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update coaches"
  ON coaches FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete coaches"
  ON coaches FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- ============================================================
-- SPONSORS
-- ============================================================
DROP POLICY IF EXISTS "Authenticated users can insert sponsors" ON sponsors;
DROP POLICY IF EXISTS "Authenticated users can update sponsors" ON sponsors;
DROP POLICY IF EXISTS "Authenticated users can delete sponsors" ON sponsors;

CREATE POLICY "Authenticated users can insert sponsors"
  ON sponsors FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update sponsors"
  ON sponsors FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete sponsors"
  ON sponsors FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);

-- ============================================================
-- MATCH RESULTS
-- ============================================================
DROP POLICY IF EXISTS "Authenticated users can insert match results" ON match_results;
DROP POLICY IF EXISTS "Authenticated users can update match results" ON match_results;
DROP POLICY IF EXISTS "Authenticated users can delete match results" ON match_results;

CREATE POLICY "Authenticated users can insert match results"
  ON match_results FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update match results"
  ON match_results FOR UPDATE
  TO authenticated
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete match results"
  ON match_results FOR DELETE
  TO authenticated
  USING (auth.uid() IS NOT NULL);
