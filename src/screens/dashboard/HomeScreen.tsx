import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, TouchableOpacity, Animated } from 'react-native';
import { Text, Avatar } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useGamification } from '../../context/GamificationContext';
import { notificationService } from '../../services/notificationService';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  const { state, getLevelProgress, getXPForNextLevel } = useGamification();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    setupNotifications();
  }, []);

  const setupNotifications = async () => {
    const granted = await notificationService.requestPermissions();
    if (granted) {
      await notificationService.scheduleStreakReminder();
    }
  };

  const progress = getLevelProgress();
  const xpToNext = getXPForNextLevel();

  return (
    <View style={styles.container}>
      {/* Animated Background Gradient */}
      <LinearGradient
        colors={['#0F172A', '#1E293B', '#0F172A']}
        style={styles.backgroundGradient}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Glassmorphic Header */}
        <Animated.View style={[styles.headerWrapper, { opacity: fadeAnim }]}>
          <LinearGradient
            colors={['rgba(99, 102, 241, 0.8)', 'rgba(139, 92, 246, 0.8)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.glassHeader}
          >
            <View style={styles.headerTop}>
              <View>
                <Text style={styles.greeting}>Hey Alex! 👋</Text>
                <Text style={styles.subtitle}>Let's crush it today</Text>
              </View>
              <View style={styles.avatarGlow}>
                <Avatar.Text
                  size={52}
                  label="A"
                  style={styles.avatar}
                  labelStyle={styles.avatarLabel}
                />
              </View>
            </View>

            {/* Circular XP Progress */}
            <View style={styles.xpSection}>
              <View style={styles.circularProgress}>
                <View style={styles.progressInner}>
                  <Text style={styles.levelBig}>{state.level}</Text>
                  <Text style={styles.levelLabel}>LEVEL</Text>
                </View>
              </View>
              <View style={styles.xpInfo}>
                <View style={styles.xpRow}>
                  <Icon name="star" size={16} color="#FCD34D" />
                  <Text style={styles.xpText}>{state.xp} XP</Text>
                </View>
                <Text style={styles.xpSubtext}>{xpToNext} XP to level up 🚀</Text>
                <View style={styles.xpBar}>
                  <View style={[styles.xpBarFill, { width: `${progress * 100}%` }]} />
                </View>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Floating Stats - Bento Box Style */}
        <Animated.View
          style={[
            styles.statsContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <FloatingStatCard
            icon="fire"
            value={state.streak.toString()}
            label="Streak"
            gradient={['#F59E0B', '#EF4444']}
            delay={0}
          />
          <FloatingStatCard
            icon="trophy"
            value="85%"
            label="Score"
            gradient={['#10B981', '#059669']}
            delay={100}
          />
          <FloatingStatCard
            icon="clock"
            value="45m"
            label="Today"
            gradient={['#6366F1', '#8B5CF6']}
            delay={200}
          />
          <FloatingStatCard
            icon="target"
            value="24"
            label="Goals"
            gradient={['#EC4899', '#D946EF']}
            delay={300}
          />
        </Animated.View>

        {/* Quick Actions - Masonry Grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="lightning-bolt" size={20} color="#F59E0B" />
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>

          <View style={styles.masonryGrid}>
            <View style={styles.masonryColumn}>
              <ActionCard
                icon="calendar"
                title="Calendar"
                gradient={['#6366F1', '#8B5CF6']}
                size="large"
                onPress={() => navigation.navigate('Calendar')}
              />
              <ActionCard
                icon="timer"
                title="Pomodoro"
                gradient={['#EF4444', '#DC2626']}
                size="small"
                onPress={() => navigation.navigate('Pomodoro')}
              />
              <ActionCard
                icon="trophy"
                title="Leaderboard"
                gradient={['#EC4899', '#D946EF']}
                size="medium"
                onPress={() => navigation.navigate('Leaderboard')}
              />
            </View>

            <View style={styles.masonryColumn}>
              <ActionCard
                icon="book-open-variant"
                title="Homework"
                gradient={['#10B981', '#059669']}
                size="medium"
                onPress={() => navigation.navigate('Homework')}
              />
              <ActionCard
                icon="file-document-edit"
                title="Exams"
                gradient={['#F59E0B', '#D97706']}
                size="large"
                onPress={() => navigation.navigate('Exams')}
              />
              <ActionCard
                icon="account-group"
                title="StudyLink"
                gradient={['#14B8A6', '#0D9488']}
                size="small"
                onPress={() => navigation.navigate('StudyLink')}
              />
            </View>
          </View>
        </View>

        {/* Quiz Challenge - Hero Card */}
        <View style={styles.section}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigation.navigate('Quiz')}
          >
            <LinearGradient
              colors={['#8B5CF6', '#7C3AED', '#6D28D9']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.heroCard}
            >
              <View style={styles.heroContent}>
                <View style={styles.heroIcon}>
                  <Icon name="help-circle" size={32} color="#FFFFFF" />
                </View>
                <View style={styles.heroText}>
                  <Text style={styles.heroTitle}>Quiz Challenge</Text>
                  <Text style={styles.heroSubtitle}>Test your knowledge & earn XP</Text>
                </View>
                <View style={styles.heroBadge}>
                  <Text style={styles.heroBadgeText}>NEW</Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Focus Mode - Hero Card */}
        <View style={styles.section}>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => navigation.navigate('FocusMode')}
          >
            <LinearGradient
              colors={['#6366F1', '#8B5CF6', '#EC4899']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.heroCard}
            >
              <View style={styles.heroContent}>
                <View style={styles.heroIcon}>
                  <Icon name="brain" size={32} color="#FFFFFF" />
                </View>
                <View style={styles.heroText}>
                  <Text style={styles.heroTitle}>AI Focus Mode</Text>
                  <Text style={styles.heroSubtitle}>ML-powered attention tracking</Text>
                </View>
                <View style={styles.heroBadge}>
                  <Text style={styles.heroBadgeText}>SOON</Text>
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Today's Tasks - Minimal Cards */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="checkbox-marked-circle" size={20} color="#10B981" />
            <Text style={styles.sectionTitle}>Today's Focus</Text>
          </View>
          <View style={styles.tasksList}>
            <TaskItem completed title="Revise algebra" />
            <TaskItem completed title="Complete quiz 2" />
            <TaskItem title="Read chapter 3" />
            <TaskItem title="Pomodoro session" />
          </View>
        </View>

        {/* Upcoming - Timeline Style */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="clock-outline" size={20} color="#6366F1" />
            <Text style={styles.sectionTitle}>Coming Up</Text>
          </View>
          <TimelineCard
            icon="file-document-edit"
            title="Math Quiz"
            time="Tomorrow, 10:00 AM"
            color="#F59E0B"
            onPress={() => navigation.navigate('Calendar')}
          />
          <TimelineCard
            icon="book-open-variant"
            title="Science Project"
            time="Oct 8, 2:00 PM"
            color="#10B981"
            onPress={() => navigation.navigate('Homework')}
          />
        </View>

        {/* Achievement Pills */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Icon name="gift" size={20} color="#EC4899" />
            <Text style={styles.sectionTitle}>Latest Unlocks</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillsContainer}>
            <AchievementPill emoji="🎯" label="First Steps" />
            <AchievementPill emoji="🔥" label="7 Day Streak" />
            <AchievementPill emoji="🏆" label="Top 10" />
            <AchievementPill emoji="🍅" label="Pomodoro Pro" />
            <AchievementPill emoji="⭐" label="Quiz Master" />
          </ScrollView>
        </View>

        {/* Bottom Quick Links */}
        <View style={styles.quickLinks}>
          <QuickLink icon="gift" label="Rewards" onPress={() => navigation.navigate('Rewards')} />
          <QuickLink icon="folder-open" label="Vault" onPress={() => navigation.navigate('StudyVault')} />
          <QuickLink icon="robot" label="AI Tutor" onPress={() => navigation.parent?.navigate('AI Tutor')} />
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

// Floating Stat Card with Animation
function FloatingStatCard({ icon, value, label, gradient, delay }: any) {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      delay,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.floatingStat, { transform: [{ scale: scaleAnim }] }]}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.statGradient}
      >
        <Icon name={icon} size={20} color="#FFFFFF" />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </LinearGradient>
    </Animated.View>
  );
}

// Masonry Action Card
function ActionCard({ icon, title, gradient, size, onPress }: any) {
  const heights = { small: 90, medium: 120, large: 150 };

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={[styles.actionCard, { height: heights[size] }]}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.actionGradient}
      >
        <Icon name={icon} size={28} color="#FFFFFF" />
        <Text style={styles.actionTitle}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

// Task Item
function TaskItem({ completed, title }: any) {
  return (
    <View style={styles.taskItem}>
      <Icon
        name={completed ? 'checkbox-marked-circle' : 'checkbox-blank-circle-outline'}
        size={20}
        color={completed ? '#10B981' : '#64748B'}
      />
      <Text style={[styles.taskText, completed && styles.taskTextCompleted]}>{title}</Text>
    </View>
  );
}

// Timeline Card
function TimelineCard({ icon, title, time, color, onPress }: any) {
  return (
    <TouchableOpacity style={styles.timelineCard} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.timelineDot, { backgroundColor: color }]} />
      <View style={styles.timelineContent}>
        <View style={styles.timelineHeader}>
          <Icon name={icon} size={18} color={color} />
          <Text style={styles.timelineTitle}>{title}</Text>
        </View>
        <Text style={styles.timelineTime}>{time}</Text>
      </View>
    </TouchableOpacity>
  );
}

// Achievement Pill
function AchievementPill({ emoji, label }: any) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillEmoji}>{emoji}</Text>
      <Text style={styles.pillLabel}>{label}</Text>
    </View>
  );
}

// Quick Link
function QuickLink({ icon, label, onPress }: any) {
  return (
    <TouchableOpacity style={styles.quickLink} onPress={onPress} activeOpacity={0.7}>
      <Icon name={icon} size={20} color="#94A3B8" />
      <Text style={styles.quickLinkText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  backgroundGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  scrollView: {
    flex: 1,
  },
  headerWrapper: {
    padding: 16,
    paddingTop: 8,
  },
  glassHeader: {
    borderRadius: 24,
    padding: 20,
    overflow: 'hidden',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  avatarGlow: {
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  avatar: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  avatarLabel: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  xpSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  circularProgress: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#10B981',
  },
  progressInner: {
    alignItems: 'center',
  },
  levelBig: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  levelLabel: {
    fontSize: 8,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
  },
  xpInfo: {
    flex: 1,
  },
  xpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  xpText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  xpSubtext: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 8,
  },
  xpBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: '#10B981',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
    marginTop: -30,
  },
  floatingStat: {
    flex: 1,
  },
  statGradient: {
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 6,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
    fontWeight: '600',
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#F1F5F9',
  },
  masonryGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  masonryColumn: {
    flex: 1,
    gap: 10,
  },
  actionCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
  },
  actionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 8,
  },
  heroCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  heroContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroText: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  heroSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  heroBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  heroBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  tasksList: {
    gap: 10,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    gap: 12,
  },
  taskText: {
    fontSize: 14,
    color: '#E2E8F0',
    flex: 1,
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  timelineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    marginBottom: 10,
    gap: 12,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  timelineContent: {
    flex: 1,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 3,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F1F5F9',
  },
  timelineTime: {
    fontSize: 12,
    color: '#94A3B8',
  },
  pillsContainer: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    gap: 6,
  },
  pillEmoji: {
    fontSize: 16,
  },
  pillLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  quickLinks: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
  },
  quickLink: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    gap: 8,
  },
  quickLinkText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
  },
});
