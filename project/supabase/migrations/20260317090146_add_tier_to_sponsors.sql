/*
  # Add tier system to sponsors table

  1. Changes
    - Add `tier` column to sponsors table with values: 'gold', 'silver', 'bronze'
    - Remove `display_order` column (replaced by tier-based ordering)
    - Set default tier to 'bronze'
  
  2. Migration Strategy
    - Add new tier column with default value
    - Keep display_order temporarily for data migration
    - Map existing display_order to tiers (1-10: gold, 11-20: silver, 21+: bronze)
    - Drop display_order column after migration
  
  3. Notes
    - Gold sponsors appear first, then silver, then bronze
    - Within each tier, sponsors are ordered by creation date
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'sponsors' AND column_name = 'tier'
  ) THEN
    ALTER TABLE sponsors ADD COLUMN tier text DEFAULT 'bronze' CHECK (tier IN ('gold', 'silver', 'bronze'));
    
    UPDATE sponsors 
    SET tier = CASE 
      WHEN display_order <= 10 THEN 'gold'
      WHEN display_order <= 20 THEN 'silver'
      ELSE 'bronze'
    END;
    
    ALTER TABLE sponsors DROP COLUMN IF EXISTS display_order;
  END IF;
END $$;