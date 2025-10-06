import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Avatar, Chip, SegmentedButtons } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const mockLeaderboard = [
  { id: '1', name: 'Sarah Chen', avatar: 'SC', xp: 3450, rank: 1, streak: 28, level: 12, badge: '👑', color: '#FFD700' },
  { id: '2', name: 'Alex Johnson', avatar: 'AJ', xp: 2360, rank: 2, streak: 12, level: 6, badge: '🥈', color: '#C0C0C0' },
  { id: '3', name: 'Mike Williams', avatar: 'MW', xp: 2100, rank: 3, streak: 15, level: 8, badge: '🥉', color: '#CD7F32' },
  { id: '4', name: 'Emily Davis', avatar: 'ED', xp: 1980, rank: 4, streak: 8, level: 7, badge: '⭐', color: '#6366F1' },
  { id: '5', name: 'John Smith', avatar: 'JS', xp: 1850, rank: 5, streak: 20, level: 9, badge: '⭐', color: '#10B981' },
  { id: '6', name: 'Lisa Brown', avatar: 'LB', xp: 1720, rank: 6, streak: 5, level: 6, badge: '⭐', color: '#F59E0B' },
  { id: '7', name: 'Tom Wilson', avatar: 'TW', xp: 1650, rank: 7, streak: 10, level: 5, badge: '⭐', color: '#EC4899' },
  { id: '8', name: 'Anna Lee', avatar: 'AL', xp: 1500, rank: 8, streak: 7, level: 5, badge: '⭐', color: '#8B5CF6' },
];

export default function LeaderboardScreen() {
  const [period, setPeriod] = useState('week');
  const currentUser = mockLeaderboard[1]; // Alex Johnson

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Leaderboard 🏆</Text>
        <Text style={styles.headerSubtitle}>Compete and climb the ranks</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Your Rank Card */}
        <Card style={styles.yourRankCard}>
          <LinearGradient
            colors={['#334155', '#1E293B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.yourRankGradient}
          >
            <View style={styles.yourRankContent}>
              <View style={styles.rankBadge}>
                <Text style={styles.rankNumber}>#{currentUser.rank}</Text>
              </View>
              <View style={styles.yourRankInfo}>
                <Text style={styles.yourRankLabel}>Your Rank</Text>
                <Text style={styles.yourRankXP}>{currentUser.xp} XP</Text>
                <View style={styles.yourRankMeta}>
                  <Icon name="fire" size={14} color="#F59E0B" />
                  <Text style={styles.yourRankMetaText}>{currentUser.streak} day streak</Text>
                  <Icon name="star" size={14} color="#6366F1" style={{ marginLeft: 12 }} />
                  <Text style={styles.yourRankMetaText}>Level {currentUser.level}</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </Card>

        {/* Period Selector */}
        <SegmentedButtons
          value={period}
          onValueChange={setPeriod}
          buttons={[
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'all', label: 'All Time' },
          ]}
          style={styles.segmented}
        />

        {/* Top 3 Podium */}
        <View style={styles.podium}>
          <PodiumCard user={mockLeaderboard[1]} rank={2} />
          <PodiumCard user={mockLeaderboard[0]} rank={1} />
          <PodiumCard user={mockLeaderboard[2]} rank={3} />
        </View>

        {/* Rest of Leaderboard */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Performers</Text>
          {mockLeaderboard.slice(3).map((user) => (
            <LeaderboardCard key={user.id} user={user} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function PodiumCard({ user, rank }: any) {
  const heights = { 1: 120, 2: 100, 3: 80 };
  const colors = { 1: '#FFD700', 2: '#C0C0C0', 3: '#CD7F32' };

  return (
    <View style={[styles.podiumCard, { height: heights[rank] }]}>
      <View style={[styles.podiumBadge, { backgroundColor: colors[rank] + '30' }]}>
        <Text style={styles.podiumEmoji}>{user.badge}</Text>
      </View>
      <Avatar.Text size={44} label={user.avatar} style={styles.podiumAvatar} />
      <Text style={styles.podiumName}>{user.name.split(' ')[0]}</Text>
      <Text style={styles.podiumXP}>{user.xp} XP</Text>
    </View>
  );
}

function LeaderboardCard({ user }: any) {
  return (
    <Card style={styles.leaderboardCard}>
      <Card.Content>
        <View style={styles.leaderboardContent}>
          <View style={styles.leaderboardLeft}>
            <Text style={styles.leaderboardRank}>#{user.rank}</Text>
            <Avatar.Text size={40} label={user.avatar} style={{ backgroundColor: user.color }} />
            <View style={styles.leaderboardInfo}>
              <Text style={styles.leaderboardName}>{user.name}</Text>
              <View style={styles.leaderboardMeta}>
                <Icon name="fire" size={12} color="#F59E0B" />
                <Text style={styles.leaderboardMetaText}>{user.streak}d</Text>
                <Icon name="star" size={12} color="#6366F1" style={{ marginLeft: 8 }} />
                <Text style={styles.leaderboardMetaText}>Lvl {user.level}</Text>
              </View>
            </View>
          </View>
          <View style={styles.leaderboardRight}>
            <Text style={styles.leaderboardXP}>{user.xp}</Text>
            <Text style={styles.leaderboardXPLabel}>XP</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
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
  yourRankCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  yourRankGradient: {
    padding: 20,
  },
  yourRankContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  rankNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  yourRankInfo: {
    flex: 1,
  },
  yourRankLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 4,
  },
  yourRankXP: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 6,
  },
  yourRankMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  yourRankMetaText: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 4,
  },
  segmented: {
    backgroundColor: '#1E293B',
    marginBottom: 16,
  },
  podium: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: 24,
    gap: 8,
  },
  podiumCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: 100,
    borderWidth: 1,
    borderColor: '#334155',
  },
  podiumBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  podiumEmoji: {
    fontSize: 20,
  },
  podiumAvatar: {
    marginBottom: 8,
  },
  podiumName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  podiumXP: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6366F1',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 12,
  },
  leaderboardCard: {
    backgroundColor: '#1E293B',
    marginBottom: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  leaderboardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leaderboardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  leaderboardRank: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#94A3B8',
    width: 32,
  },
  leaderboardInfo: {
    marginLeft: 12,
    flex: 1,
  },
  leaderboardName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  leaderboardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leaderboardMetaText: {
    fontSize: 11,
    color: '#94A3B8',
    marginLeft: 4,
  },
  leaderboardRight: {
    alignItems: 'flex-end',
  },
  leaderboardXP: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6366F1',
  },
  leaderboardXPLabel: {
    fontSize: 10,
    color: '#94A3B8',
  },
});
