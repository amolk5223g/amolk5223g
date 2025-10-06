import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useGamification } from '../../context/GamificationContext';

const { width } = Dimensions.get('window');

export default function AnalyticsScreen() {
  const { state } = useGamification();

  const stats = [
    { label: 'Total XP', value: state.xp, icon: 'star', color: '#F59E0B', change: '+12%' },
    { label: 'Study Time', value: '24h', icon: 'clock', color: '#6366F1', change: '+8%' },
    { label: 'Quizzes', value: '18', icon: 'help-circle', color: '#10B981', change: '+25%' },
    { label: 'Streak', value: `${state.streak}d`, icon: 'fire', color: '#EF4444', change: '+2d' },
  ];

  const weeklyData = [
    { day: 'Mon', hours: 2, xp: 150 },
    { day: 'Tue', hours: 3, xp: 220 },
    { day: 'Wed', hours: 1.5, xp: 100 },
    { day: 'Thu', hours: 4, xp: 300 },
    { day: 'Fri', hours: 2.5, xp: 180 },
    { day: 'Sat', hours: 3.5, xp: 250 },
    { day: 'Sun', hours: 2, xp: 160 },
  ];

  const maxHours = Math.max(...weeklyData.map(d => d.hours));

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Your Progress 📊</Text>
        <Text style={styles.headerSubtitle}>This week's analytics</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <Card key={index} style={styles.statCard}>
              <LinearGradient
                colors={[stat.color, stat.color + 'CC']}
                style={styles.statGradient}
              >
                <Icon name={stat.icon} size={28} color="#FFFFFF" />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <View style={styles.statChange}>
                  <Icon name="trending-up" size={12} color="#FFFFFF" />
                  <Text style={styles.statChangeText}>{stat.change}</Text>
                </View>
              </LinearGradient>
            </Card>
          ))}
        </View>

        {/* Weekly Chart */}
        <Card style={styles.chartCard}>
          <Card.Content>
            <Text style={styles.chartTitle}>Study Hours This Week</Text>
            <View style={styles.chart}>
              {weeklyData.map((data, index) => (
                <View key={index} style={styles.bar}>
                  <View style={styles.barContainer}>
                    <LinearGradient
                      colors={['#6366F1', '#8B5CF6']}
                      style={[
                        styles.barFill,
                        { height: `${(data.hours / maxHours) * 100}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.barValue}>{data.hours}h</Text>
                  <Text style={styles.barLabel}>{data.day}</Text>
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Subject Performance */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Subject Performance</Text>
            <ProgressItem subject="Math" score={85} color="#6366F1" />
            <ProgressItem subject="Science" score={92} color="#10B981" />
            <ProgressItem subject="History" score={78} color="#F59E0B" />
            <ProgressItem subject="English" score={88} color="#8B5CF6" />
          </Card.Content>
        </Card>

        {/* Achievements Progress */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Achievement Progress</Text>
            <Text style={styles.achievementText}>
              {state.achievements.length} / 10 unlocked
            </Text>
            <View style={styles.achievementBar}>
              <View
                style={[
                  styles.achievementBarFill,
                  { width: `${(state.achievements.length / 10) * 100}%` },
                ]}
              />
            </View>
          </Card.Content>
        </Card>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

function ProgressItem({ subject, score, color }: any) {
  return (
    <View style={styles.progressItem}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressSubject}>{subject}</Text>
        <Text style={[styles.progressScore, { color }]}>{score}%</Text>
      </View>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressBarFill,
            { width: `${score}%`, backgroundColor: color },
          ]}
        />
      </View>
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    width: (width - 44) / 2,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 16,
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
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  statChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  statChangeText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  chartCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 20,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
    paddingBottom: 30,
  },
  bar: {
    flex: 1,
    alignItems: 'center',
  },
  barContainer: {
    flex: 1,
    width: '70%',
    backgroundColor: '#334155',
    borderRadius: 8,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 8,
  },
  barValue: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F1F5F9',
    marginTop: 6,
  },
  barLabel: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 16,
  },
  progressItem: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressSubject: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  progressScore: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#334155',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  achievementText: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 12,
  },
  achievementBar: {
    height: 12,
    backgroundColor: '#334155',
    borderRadius: 6,
    overflow: 'hidden',
  },
  achievementBarFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 6,
  },
});
