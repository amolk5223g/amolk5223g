// Backend configuration for future integration

export const BACKEND_CONFIG = {
  supabase: {
    url: process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL',
    anonKey: process.env.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_KEY',
  },
  api: {
    baseUrl: process.env.API_URL || 'http://localhost:3000',
    timeout: 10000,
  },
  features: {
    realTimeSync: false, // Enable when backend is ready
    cloudStorage: false,
    pushNotifications: false,
  },
};

// Placeholder API service
export const api = {
  // User endpoints
  login: async (email: string, password: string) => {
    // TODO: Implement Supabase auth
    console.log('Backend integration pending');
  },
  
  // Progress endpoints
  syncProgress: async (userId: string, data: any) => {
    // TODO: Implement progress sync
    console.log('Progress sync pending');
  },
  
  // Leaderboard endpoints
  fetchLeaderboard: async () => {
    // TODO: Implement leaderboard fetch
    console.log('Leaderboard fetch pending');
  },
};
