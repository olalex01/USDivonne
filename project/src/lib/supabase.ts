import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface News {
  id: string;
  title: string;
  content: string;
  image_url: string;
  date: string;
  pinned: boolean;
  created_at: string;
  updated_at: string;
}

export interface Team {
  id: string;
  name: string;
  category: string;
  level: string;
  players: number;
  achievements: string | null;
  link: string | null;
  created_at: string;
  updated_at: string;
  coach?: Coach;
}

export interface Coach {
  id: string;
  team_id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  created_at: string;
  updated_at: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo_url: string;
  website_url: string | null;
  tier: 'gold' | 'silver' | 'bronze';
  created_at: string;
  updated_at: string;
}

export interface MatchResult {
  id: string;
  team_id: string;
  is_home: boolean;
  opponent: string;
  score_team: number;
  score_opponent: number;
  match_date: string;
  created_at: string;
  updated_at: string;
  team?: Team;
}
