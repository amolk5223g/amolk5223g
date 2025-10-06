import { supabase } from '../config/supabase';

export const supabaseService = {
  // Auth
  signUp: async (email: string, password: string, name: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
      },
    });
    if (error) throw error;
    return data;
  },

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  // User Progress
  getUserProgress: async (userId: string) => {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  updateUserProgress: async (userId: string, progress: any) => {
    const { data, error } = await supabase
      .from('user_progress')
      .update({
        xp: progress.xp,
        level: progress.level,
        streak: progress.streak,
        last_study_date: progress.lastStudyDate,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Achievements
  getUserAchievements: async (userId: string) => {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .eq('user_id', userId);
    
    if (error) throw error;
    return data;
  },

  unlockAchievement: async (userId: string, achievementId: string) => {
    const { data, error } = await supabase
      .from('achievements')
      .insert({
        user_id: userId,
        achievement_id: achievementId,
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Quiz Results
  saveQuizResult: async (userId: string, result: any) => {
    const { data, error } = await supabase
      .from('quiz_results')
      .insert({
        user_id: userId,
        subject: result.subject,
        score: result.score,
        total_questions: result.totalQuestions,
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  getQuizResults: async (userId: string) => {
    const { data, error } = await supabase
      .from('quiz_results')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Pomodoro Sessions
  savePomodoroSession: async (userId: string, duration: number) => {
    const { data, error } = await supabase
      .from('pomodoro_sessions')
      .insert({
        user_id: userId,
        duration,
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Leaderboard
  getLeaderboard: async (limit: number = 100) => {
    const { data, error } = await supabase
      .from('user_progress')
      .select(`
        *,
        profiles:user_id (name, email)
      `)
      .order('xp', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },
};
