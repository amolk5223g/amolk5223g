import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, ScrollView, Animated } from 'react-native';
import { Text, Card, IconButton, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useGamification } from '../../context/GamificationContext';

const WORK_TIME = 25 * 60; // 25 minutes in seconds
const BREAK_TIME = 5 * 60; // 5 minutes in seconds
const LONG_BREAK = 15 * 60; // 15 minutes in seconds

export default function PomodoroScreen() {
  const { addXP, updateStreak, unlockAchievement } = useGamification();
  
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break' | 'longBreak'>('work');
  const [sessions, setSessions] = useState(0);
  const [sessionHistory, setSessionHistory] = useState<any[]>([]);
  
  const circleAnimation = useRef(new Animated.Value(0)).current;
  const pulseAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let interval: any = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerComplete();
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  useEffect(() => {
    // Pulse animation when timer is active
    if (isActive) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnimation, {
            toValue: 1.05,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnimation.setValue(1);
    }
  }, [isActive]);

  const handleTimerComplete = () => {
    setIsActive(false);
    
    if (mode === 'work') {
      const newSessions = sessions + 1;
      setSessions(newSessions);
      
      // AWARD XP FOR COMPLETING WORK SESSION
      addXP(10);
      
      // Update daily streak
      updateStreak();
      
      // Unlock achievements based on sessions completed
      if (newSessions === 1) {
        unlockAchievement('pomodoro-beginner');
      }
      if (newSessions === 10) {
        unlockAchievement('pomodoro-pro');
      }
      if (newSessions === 25) {
        unlockAchievement('pomodoro-master');
      }
      
      // Add to history
      const now = new Date();
      setSessionHistory([
        {
          id: Date.now(),
          type: 'work',
          duration: 25,
          completedAt: now.toLocaleTimeString(),
        },
        ...sessionHistory,
      ]);

      // Switch to break
      if (newSessions % 4 === 0) {
        setMode('longBreak');
        setTimeLeft(LONG_BREAK);
      } else {
        setMode('break');
        setTimeLeft(BREAK_TIME);
      }
    } else {
      setMode('work');
      setTimeLeft(WORK_TIME);
    }
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMode('work');
    setTimeLeft(WORK_TIME);
  };

  const skipTimer = () => {
    setTimeLeft(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    const total = mode === 'work' ? WORK_TIME : mode === 'break' ? BREAK_TIME : LONG_BREAK;
    return (total - timeLeft) / total;
  };

  const getModeColor = () => {
    switch (mode) {
      case 'work':
        return ['#6366F1', '#8B5CF6'];
      case 'break':
        return ['#10B981', '#059669'];
      case 'longBreak':
        return ['#F59E0B', '#D97706'];
    }
  };

  const getModeTitle = () => {
    switch (mode) {
      case 'work':
        return 'Focus Session';
      case 'break':
        return 'Short Break';
      case 'longBreak':
        return 'Long Break';
    }
  };

  const getModeIcon = () => {
    switch (mode) {
      case 'work':
        return 'brain';
      case 'break':
        return 'coffee';
      case 'longBreak':
        return 'spa';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={getModeColor()}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Pomodoro Timer 🍅</Text>
        <Text style={styles.headerSubtitle}>Stay focused and productive</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Mode Selector */}
        <View style={styles.modeSelector}>
          <Chip
            mode={mode === 'work' ? 'flat' : 'outlined'}
            selected={mode === 'work'}
            onPress={() => {
              setMode('work');
              setTimeLeft(WORK_TIME);
              setIsActive(false);
            }}
            style={[styles.modeChip, mode === 'work' && styles.modeChipActive]}
            textStyle={styles.modeChipText}
          >
            Work
          </Chip>
          <Chip
            mode={mode === 'break' ? 'flat' : 'outlined'}
            selected={mode === 'break'}
            onPress={() => {
              setMode('break');
              setTimeLeft(BREAK_TIME);
              setIsActive(false);
            }}
            style={[styles.modeChip, mode === 'break' && styles.modeChipActiveBreak]}
            textStyle={styles.modeChipText}
          >
            Break
          </Chip>
          <Chip
            mode={mode === 'longBreak' ? 'flat' : 'outlined'}
            selected={mode === 'longBreak'}
            onPress={() => {
              setMode('longBreak');
              setTimeLeft(LONG_BREAK);
              setIsActive(false);
            }}
            style={[styles.modeChip, mode === 'longBreak' && styles.modeChipActiveLong]}
            textStyle={styles.modeChipText}
          >
            Long Break
          </Chip>
        </View>

        {/* Timer Display */}
        <Card style={styles.timerCard}>
          <LinearGradient
            colors={getModeColor()}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.timerGradient}
          >
            <View style={styles.timerContent}>
              <Icon name={getModeIcon()} size={48} color="#FFFFFF" style={{ marginBottom: 16 }} />
              <Text style={styles.modeTitle}>{getModeTitle()}</Text>
              
              <Animated.View style={[styles.timerCircle, { transform: [{ scale: pulseAnimation }] }]}>
                <View style={styles.progressCircle}>
                  <View style={[styles.progressFill, { height: `${getProgress() * 100}%` }]} />
                </View>
                <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
              </Animated.View>

              {/* Controls */}
              <View style={styles.controls}>
                <IconButton
                  icon="restart"
                  iconColor="#FFFFFF"
                  size={28}
                  onPress={resetTimer}
                  style={styles.controlButton}
                />
                <IconButton
                  icon={isActive ? 'pause' : 'play'}
                  iconColor="#FFFFFF"
                  size={52}
                  onPress={toggleTimer}
                  style={styles.playButton}
                />
                <IconButton
                  icon="skip-next"
                  iconColor="#FFFFFF"
                  size={28}
                  onPress={skipTimer}
                  style={styles.controlButton}
                />
              </View>
            </View>
          </LinearGradient>
        </Card>

        {/* Stats */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Icon name="check-circle" size={32} color="#10B981" />
              <Text style={styles.statValue}>{sessions}</Text>
              <Text style={styles.statLabel}>Sessions Today</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Icon name="clock-outline" size={32} color="#6366F1" />
              <Text style={styles.statValue}>{sessions * 25}m</Text>
              <Text style={styles.statLabel}>Focus Time</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Session History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Session History</Text>
          {sessionHistory.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Card.Content style={styles.emptyContent}>
                <Icon name="history" size={48} color="#64748B" />
                <Text style={styles.emptyText}>No sessions yet</Text>
                <Text style={styles.emptySubtext}>Start your first Pomodoro!</Text>
              </Card.Content>
            </Card>
          ) : (
            sessionHistory.map((session) => (
              <Card key={session.id} style={styles.historyCard}>
                <Card.Content>
                  <View style={styles.historyItem}>
                    <Icon name="check-circle" size={20} color="#10B981" />
                    <View style={styles.historyInfo}>
                      <Text style={styles.historyTitle}>
                        {session.duration} minute {session.type} session
                      </Text>
                      <Text style={styles.historyTime}>{session.completedAt}</Text>
                    </View>
                    <Chip mode="outlined" style={styles.xpChip} textStyle={styles.xpText}>
                      +10 XP
                    </Chip>
                  </View>
                </Card.Content>
              </Card>
            ))
          )}
        </View>

        {/* Tips */}
        <Card style={styles.tipsCard}>
          <Card.Content>
            <View style={styles.tipsHeader}>
              <Icon name="lightbulb" size={24} color="#F59E0B" />
              <Text style={styles.tipsTitle}>Pomodoro Tips</Text>
            </View>
            <Text style={styles.tipText}>• Work for 25 minutes without distractions</Text>
            <Text style={styles.tipText}>• Take a 5-minute break to recharge</Text>
            <Text style={styles.tipText}>• After 4 sessions, take a longer 15-minute break</Text>
            <Text style={styles.tipText}>• Use breaks to stretch, hydrate, or relax</Text>
            <Text style={styles.tipText}>• Earn 10 XP for each completed session! 🎯</Text>
          </Card.Content>
        </Card>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    padding: 24,
    paddingTop: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  modeSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  modeChip: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  modeChipActive: {
    backgroundColor: '#6366F1',
  },
  modeChipActiveBreak: {
    backgroundColor: '#10B981',
  },
  modeChipActiveLong: {
    backgroundColor: '#F59E0B',
  },
  modeChipText: {
    color: '#F1F5F9',
  },
  timerCard: {
    marginBottom: 20,
    borderRadius: 24,
    overflow: 'hidden',
  },
  timerGradient: {
    padding: 32,
  },
  timerContent: {
    alignItems: 'center',
  },
  modeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 24,
  },
  timerCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    position: 'relative',
    overflow: 'hidden',
  },
  progressCircle: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  progressFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  timerText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#FFFFFF',
    zIndex: 1,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  controlButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  playButton: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    width: 80,
    height: 80,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statContent: {
    alignItems: 'center',
    padding: 16,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 12,
  },
  emptyCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  emptyContent: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#94A3B8',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  historyCard: {
    backgroundColor: '#1E293B',
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 2,
  },
  historyTime: {
    fontSize: 12,
    color: '#94A3B8',
  },
  xpChip: {
    height: 24,
    borderColor: '#10B981',
  },
  xpText: {
    fontSize: 11,
    color: '#10B981',
    marginVertical: 0,
  },
  tipsCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginLeft: 12,
  },
  tipText: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 6,
    paddingLeft: 8,
  },
});
