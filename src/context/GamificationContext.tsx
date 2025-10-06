import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface GamificationState {
  xp: number;
  level: number;
  streak: number;
  achievements: string[];
  lastStudyDate: string | null;
}

interface GamificationContextType {
  state: GamificationState;
  addXP: (amount: number) => void;
  unlockAchievement: (id: string) => void;
  updateStreak: () => void;
  getLevelProgress: () => number;
  getXPForNextLevel: () => number;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

export function GamificationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GamificationState>({
    xp: 2360,
    level: 6,
    streak: 12,
    achievements: ['first-steps', '7-day-warrior', 'perfect-score', 'math-master', 'early-bird'],
    lastStudyDate: new Date().toISOString(),
  });

  // Load saved state
  useEffect(() => {
    loadState();
  }, []);

  // Save state whenever it changes
  useEffect(() => {
    saveState();
  }, [state]);

  const loadState = async () => {
    try {
      const saved = await AsyncStorage.getItem('gamification');
      if (saved) {
        setState(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Failed to load gamification state:', error);
    }
  };

  const saveState = async () => {
    try {
      await AsyncStorage.setItem('gamification', JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save gamification state:', error);
    }
  };

  const getXPForLevel = (level: number) => {
    return level * 500;
  };

  const getXPForNextLevel = () => {
    return getXPForLevel(state.level + 1) - state.xp;
  };

  const getLevelProgress = () => {
    const currentLevelXP = getXPForLevel(state.level);
    const nextLevelXP = getXPForLevel(state.level + 1);
    const progressXP = state.xp - currentLevelXP;
    const requiredXP = nextLevelXP - currentLevelXP;
    return progressXP / requiredXP;
  };

  const addXP = (amount: number) => {
    setState((prev) => {
      const newXP = prev.xp + amount;
      const currentLevelXP = getXPForLevel(prev.level);
      const nextLevelXP = getXPForLevel(prev.level + 1);

      if (newXP >= nextLevelXP) {
        const newLevel = prev.level + 1;
        return { ...prev, xp: newXP, level: newLevel };
      }

      return { ...prev, xp: newXP };
    });
  };

  const unlockAchievement = (id: string) => {
    setState((prev) => {
      if (prev.achievements.includes(id)) return prev;
      return { ...prev, achievements: [...prev.achievements, id] };
    });
  };

  const updateStreak = () => {
    const today = new Date().toDateString();
    const lastStudy = state.lastStudyDate ? new Date(state.lastStudyDate).toDateString() : null;

    if (lastStudy !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      setState((prev) => {
        if (lastStudy === yesterdayStr) {
          return {
            ...prev,
            streak: prev.streak + 1,
            lastStudyDate: new Date().toISOString(),
          };
        } else {
          return {
            ...prev,
            streak: 1,
            lastStudyDate: new Date().toISOString(),
          };
        }
      });
    }
  };

  return (
    <GamificationContext.Provider
      value={{
        state,
        addXP,
        unlockAchievement,
        updateStreak,
        getLevelProgress,
        getXPForNextLevel,
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error('useGamification must be used within GamificationProvider');
  }
  return context;
}
