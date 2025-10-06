import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rzvvcvwtzlrjbjmrjmnb.supabase.coE_URL'; // Paste your URL here
const supabaseAnonKey = 'YeyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ6dnZjdnd0emxyamJqbXJqbW5iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2NTAyOTYsImV4cCI6MjA3NTIyNjI5Nn0.GXWUfMZFpdFPWcEouNC-b-my1F-6CxsCFgXtOX60_-Y'; // Paste your key here

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  xp: number;
  level: number;
  streak: number;
  last_study_date: string | null;
}

export interface Achievement {
  id: string;
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
}

export interface QuizResult {
  id: string;
  user_id: string;
  subject: string;
  score: number;
  total_questions: number;
  completed_at: string;
}
