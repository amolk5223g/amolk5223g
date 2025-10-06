import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { Text, Card, Button, Avatar, ProgressBar } from 'react-native-paper';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Hi Alex 👋</Text>
            <Text style={styles.subtitle}>Ready to learn today?</Text>
          </View>
          <Avatar.Text
            size={48}
            label="A"
            style={styles.avatar}
            color="#FFFFFF"
            backgroundColor="rgba(255,255,255,0.2)"
          />
        </View>

        {/* Level Progress */}
        <View style={styles.levelCard}>
          <View style={styles.levelHeader}>
            <Text style={styles.levelText}>Level 6 🔥</Text>
            <Text style={styles.xpText}>2,360 XP</Text>
          </View>
          <ProgressBar
            progress={0.7}
            color="#10B981"
            style={styles.progressBar}
          />
          <Text style={styles.nextLevel}>640 XP to Level 7</Text>
        </View>
      </LinearGradient>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          icon="fire"
          value="12"
          label="Day Streak"
          gradient={['#F59E0B', '#EF4444']}
        />
        <StatCard
          icon="trophy"
          value="85%"
          label="Avg Score"
          gradient={['#10B981', '#059669']}
        />
        <StatCard
          icon="clock-outline"
          value="45m"
          label="Study Time"
          gradient={['#6366F1', '#8B5CF6']}
        />
        <StatCard
          icon="check-circle"
          value="24"
          label="Completed"
          gradient={['#EC4899', '#D946EF']}
        />
      </View>

      {/* Quick Actions Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickGrid}>
          <QuickActionCard
            icon="calendar"
            title="Calendar"
            color={['#6366F1', '#8B5CF6']}
            onPress={() => navigation.navigate('Calendar')}
          />
          <QuickActionCard
            icon="book-open-variant"
            title="Homework"
            color={['#10B981', '#059669']}
            onPress={() => navigation.navigate('Homework')}
          />
          <QuickActionCard
            icon="file-document-edit"
            title="Exams"
            color={['#F59E0B', '#D97706']}
            onPress={() => navigation.navigate('Exams')}
          />
          <QuickActionCard
            icon="timer"
            title="Pomodoro"
            color={['#EF4444', '#DC2626']}
            onPress={() => navigation.navigate('Pomodoro')}
          />
          <QuickActionCard
            icon="trophy"
            title="Leaderboard"
            color={['#EC4899', '#D946EF']}
            onPress={() => navigation.navigate('Leaderboard')}
          />
          <QuickActionCard
            icon="account-group"
            title="StudyLink"
            color={['#14B8A6', '#0D9488']}
            onPress={() => navigation.navigate('StudyLink')}
          />
          <QuickActionCard
            icon="gift"
            title="Rewards"
            color={['#8B5CF6', '#7C3AED']}
            onPress={() => navigation.navigate('Rewards')}
          />
        </View>
      </View>

      {/* Featured Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured</Text>
        <FeatureCard
          icon="target"
          title="Start Focus Session"
          subtitle="AI-powered learning mode"
          gradient={['#6366F1', '#8B5CF6']}
          onPress={() => navigation.navigate('FocusMode')}
        />
        <FeatureCard
          icon="folder-open"
          title="Study Vault"
          subtitle="Access your materials"
          gradient={['#10B981', '#059669']}
          onPress={() => navigation.navigate('StudyVault')}
        />
      </View>

      {/* Today's Plan */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Plan</Text>
        <Card style={styles.planCard}>
          <Card.Content>
            <View style={styles.planItem}>
              <Icon name="checkbox-marked-circle" size={20} color="#10B981" />
              <Text style={styles.planText}>Revise algebra notes</Text>
            </View>
            <View style={styles.planItem}>
              <Icon name="checkbox-marked-circle" size={20} color="#10B981" />
              <Text style={styles.planText}>Complete quiz 2</Text>
            </View>
            <View style={styles.planItem}>
              <Icon name="checkbox-blank-circle-outline" size={20} color="#64748B" />
              <Text style={styles.planText}>Read chapter 3</Text>
            </View>
            <View style={styles.planItem}>
              <Icon name="checkbox-blank-circle-outline" size={20} color="#64748B" />
              <Text style={styles.planText}>Complete Pomodoro session</Text>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Upcoming Events */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Calendar')}>
            <Text style={styles.viewAll}>View all →</Text>
          </TouchableOpacity>
        </View>
        <Card style={styles.upcomingCard}>
          <Card.Content>
            <View style={styles.upcomingItem}>
              <Icon name="file-document-edit" size={20} color="#F59E0B" />
              <View style={styles.upcomingInfo}>
                <Text style={styles.upcomingTitle}>Math Quiz</Text>
                <Text style={styles.upcomingDate}>Tomorrow, 10:00 AM</Text>
              </View>
            </View>
          </Card.Content>
        </Card>
        <Card style={[styles.upcomingCard, { marginTop: 8 }]}>
          <Card.Content>
            <View style={styles.upcomingItem}>
              <Icon name="book-open-variant" size={20} color="#10B981" />
              <View style={styles.upcomingInfo}>
                <Text style={styles.upcomingTitle}>Science Project Due</Text>
                <Text style={styles.upcomingDate}>Oct 8, 2:00 PM</Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Rewards Snapshot */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Achievements</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Rewards')}>
            <Text style={styles.viewAll}>View all →</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.rewardsRow}>
          <View style={styles.rewardBadge}>
            <Text style={styles.rewardIcon}>🎯</Text>
          </View>
          <View style={styles.rewardBadge}>
            <Text style={styles.rewardIcon}>⭐</Text>
          </View>
          <View style={styles.rewardBadge}>
            <Text style={styles.rewardIcon}>🏆</Text>
          </View>
          <View style={styles.rewardBadge}>
            <Text style={styles.rewardIcon}>🍅</Text>
          </View>
          <View style={styles.rewardBadgePlus}>
            <Text style={styles.plusText}>+20</Text>
          </View>
        </View>
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

// Stat Card Component
function StatCard({ icon, value, label, gradient }: any) {
  return (
    <View style={styles.statCard}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.statGradient}
      >
        <Icon name={icon} size={24} color="#FFFFFF" />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </LinearGradient>
    </View>
  );
}

// Quick Action Card Component (Small Square Cards)
function QuickActionCard({ icon, title, color, onPress }: any) {
  return (
    <TouchableOpacity style={styles.quickActionCard} onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={color}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.quickActionGradient}
      >
        <Icon name={icon} size={28} color="#FFFFFF" />
        <Text style={styles.quickActionTitle}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

// Feature Card Component (Large Cards)
function FeatureCard({ icon, title, subtitle, gradient, onPress }: any) {
  return (
    <TouchableOpacity style={styles.featureCard} onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.featureGradient}
      >
        <Icon name={icon} size={32} color="#FFFFFF" />
        <View style={styles.featureInfo}>
          <Text style={styles.featureTitle}>{title}</Text>
          <Text style={styles.featureSubtitle}>{subtitle}</Text>
        </View>
        <Icon name="chevron-right" size={24} color="rgba(255,255,255,0.8)" />
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    padding: 20,
    paddingTop: 10,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  avatar: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  levelCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 16,
    borderRadius: 16,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  levelText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  xpText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#10B981',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  nextLevel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    marginTop: -20,
  },
  statCard: {
    width: (width - 48) / 2,
    margin: 6,
  },
  statGradient: {
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 12,
  },
  viewAll: {
    fontSize: 14,
    color: '#6366F1',
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    width: (width - 56) / 3,
    aspectRatio: 1,
  },
  quickActionGradient: {
    flex: 1,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  quickActionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 8,
    textAlign: 'center',
  },
  featureCard: {
    marginBottom: 12,
  },
  featureGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
  },
  featureInfo: {
    flex: 1,
    marginLeft: 16,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  featureSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  planCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
  },
  planItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  planText: {
    fontSize: 14,
    color: '#E2E8F0',
    marginLeft: 12,
  },
  upcomingCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#6366F1',
  },
  upcomingItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  upcomingInfo: {
    marginLeft: 12,
  },
  upcomingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 2,
  },
  upcomingDate: {
    fontSize: 13,
    color: '#94A3B8',
  },
  rewardsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  rewardBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#334155',
  },
  rewardBadgePlus: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rewardIcon: {
    fontSize: 24,
  },
  plusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#94A3B8',
  },
});
