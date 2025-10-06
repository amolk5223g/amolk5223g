import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, ProgressBar, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const mockAchievements = [
  { id: '1', title: 'First Steps', description: 'Complete your first study session', icon: '🎯', unlocked: true, rarity: 'common', xp: 10, date: 'Oct 1' },
  { id: '2', title: '7 Day Warrior', description: 'Maintain a 7-day study streak', icon: '🔥', unlocked: true, rarity: 'rare', xp: 50, date: 'Oct 5' },
  { id: '3', title: 'Perfect Score', description: 'Get 100% on any quiz', icon: '🏆', unlocked: true, rarity: 'epic', xp: 100, date: 'Oct 3' },
  { id: '4', title: 'Math Master', description: 'Complete 10 math quizzes', icon: '🧮', unlocked: true, rarity: 'rare', xp: 75, date: 'Oct 2' },
  { id: '5', title: 'Early Bird', description: 'Study before 8 AM', icon: '🌅', unlocked: true, rarity: 'common', xp: 20, date: 'Sep 30' },
  { id: '6', title: 'Night Owl', description: 'Study after 10 PM', icon: '🦉', unlocked: false, rarity: 'common', xp: 20, date: null },
  { id: '7', title: 'Speed Demon', description: 'Complete a quiz in under 5 minutes', icon: '⚡', unlocked: false, rarity: 'epic', xp: 100, date: null },
  { id: '8', title: 'Social Butterfly', description: 'Join 3 study groups', icon: '🦋', unlocked: false, rarity: 'rare', xp: 60, date: null },
  { id: '9', title: 'Bookworm', description: 'Read 50 pages', icon: '📚', unlocked: false, rarity: 'common', xp: 30, date: null },
  { id: '10', title: 'Legend', description: 'Reach Level 20', icon: '👑', unlocked: false, rarity: 'legendary', xp: 500, date: null },
];

const mockBadges = [
  { id: '1', name: 'Math Genius', icon: '🧮', color: '#6366F1', progress: 100 },
  { id: '2', name: 'Science Pro', icon: '🔬', color: '#10B981', progress: 75 },
  { id: '3', name: 'Speed Reader', icon: '📖', color: '#F59E0B', progress: 60 },
  { id: '4', name: 'Quiz Master', icon: '🎯', color: '#EC4899', progress: 45 },
];

const rarityColors = {
  common: '#94A3B8',
  rare: '#6366F1',
  epic: '#8B5CF6',
  legendary: '#F59E0B',
};

export default function RewardsScreen() {
  const [filter, setFilter] = useState('all');

  const filteredAchievements = mockAchievements.filter((achievement) => {
    if (filter === 'all') return true;
    if (filter === 'unlocked') return achievement.unlocked;
    if (filter === 'locked') return !achievement.unlocked;
    return true;
  });

  const stats = {
    unlocked: mockAchievements.filter(a => a.unlocked).length,
    total: mockAchievements.length,
    totalXP: mockAchievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.xp, 0),
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Rewards 🎮</Text>
        <Text style={styles.headerSubtitle}>Unlock achievements and earn badges</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Progress Card */}
        <Card style={styles.progressCard}>
          <LinearGradient
            colors={['#334155', '#1E293B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.progressGradient}
          >
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Achievement Progress</Text>
              <Text style={styles.progressPercentage}>
                {Math.round((stats.unlocked / stats.total) * 100)}%
              </Text>
            </View>
            <ProgressBar 
              progress={stats.unlocked / stats.total} 
              color="#10B981" 
              style={styles.progressBar} 
            />
            <View style={styles.progressStats}>
              <View style={styles.progressStat}>
                <Icon name="trophy" size={16} color="#F59E0B" />
                <Text style={styles.progressStatText}>{stats.unlocked}/{stats.total} Unlocked</Text>
              </View>
              <View style={styles.progressStat}>
                <Icon name="star" size={16} color="#6366F1" />
                <Text style={styles.progressStatText}>{stats.totalXP} XP Earned</Text>
              </View>
            </View>
          </LinearGradient>
        </Card>

        {/* Badge Collection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Badge Collection</Text>
          <View style={styles.badgesGrid}>
            {mockBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </View>
        </View>

        {/* Filter Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
          {['all', 'unlocked', 'locked'].map((f) => (
            <Chip
              key={f}
              mode={filter === f ? 'flat' : 'outlined'}
              selected={filter === f}
              onPress={() => setFilter(f)}
              style={[styles.filterChip, filter === f && styles.filterChipSelected]}
              textStyle={styles.filterChipText}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Chip>
          ))}
        </ScrollView>

        {/* Achievements Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsGrid}>
            {filteredAchievements.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function BadgeCard({ badge }: any) {
  return (
    <Card style={styles.badgeCard}>
      <Card.Content style={styles.badgeContent}>
        <View style={[styles.badgeIcon, { backgroundColor: badge.color + '20' }]}>
          <Text style={styles.badgeEmoji}>{badge.icon}</Text>
        </View>
        <Text style={styles.badgeName}>{badge.name}</Text>
        <ProgressBar 
          progress={badge.progress / 100} 
          color={badge.color} 
          style={styles.badgeProgress} 
        />
        <Text style={styles.badgeProgressText}>{badge.progress}%</Text>
      </Card.Content>
    </Card>
  );
}

function AchievementCard({ achievement }: any) {
  return (
    <TouchableOpacity 
      style={styles.achievementCard}
      activeOpacity={0.8}
    >
      <Card style={[
        styles.achievementCardInner,
        !achievement.unlocked && styles.achievementLocked
      ]}>
        <Card.Content>
          <View style={styles.achievementHeader}>
            <View style={[
              styles.achievementIcon,
              { backgroundColor: rarityColors[achievement.rarity] + '20' }
            ]}>
              <Text style={styles.achievementEmoji}>{achievement.icon}</Text>
            </View>
            <Chip 
              mode="outlined" 
              style={[styles.rarityChip, { borderColor: rarityColors[achievement.rarity] }]}
              textStyle={[styles.rarityText, { color: rarityColors[achievement.rarity] }]}
            >
              {achievement.rarity}
            </Chip>
          </View>
          
          <Text style={[
            styles.achievementTitle,
            !achievement.unlocked && styles.achievementTitleLocked
          ]}>
            {achievement.title}
          </Text>
          
          <Text style={styles.achievementDescription}>
            {achievement.description}
          </Text>
          
          <View style={styles.achievementFooter}>
            <View style={styles.xpBadge}>
              <Icon name="star" size={14} color="#F59E0B" />
              <Text style={styles.xpText}>{achievement.xp} XP</Text>
            </View>
            {achievement.unlocked && (
              <Text style={styles.unlockedDate}>Unlocked {achievement.date}</Text>
            )}
            {!achievement.unlocked && (
              <Icon name="lock" size={16} color="#64748B" />
            )}
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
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
  progressCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  progressGradient: {
    padding: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10B981',
  },
  progressBar: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#334155',
    marginBottom: 12,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  progressStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressStatText: {
    fontSize: 13,
    color: '#94A3B8',
    marginLeft: 6,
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
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  badgeCard: {
    width: '48%',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  badgeContent: {
    alignItems: 'center',
    padding: 16,
  },
  badgeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  badgeEmoji: {
    fontSize: 32,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 8,
    textAlign: 'center',
  },
  badgeProgress: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    backgroundColor: '#334155',
    marginBottom: 6,
  },
  badgeProgressText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  filters: {
    marginBottom: 16,
  },
  filterChip: {
    marginRight: 8,
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  filterChipSelected: {
    backgroundColor: '#6366F1',
  },
  filterChipText: {
    color: '#F1F5F9',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  achievementCard: {
    width: '48%',
  },
  achievementCardInner: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementEmoji: {
    fontSize: 24,
  },
  rarityChip: {
    height: 20,
  },
  rarityText: {
    fontSize: 9,
    marginVertical: 0,
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 6,
  },
  achievementTitleLocked: {
    color: '#94A3B8',
  },
  achievementDescription: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 12,
    lineHeight: 16,
  },
  achievementFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F59E0B20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  xpText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#F59E0B',
    marginLeft: 4,
  },
  unlockedDate: {
    fontSize: 10,
    color: '#64748B',
    fontStyle: 'italic',
  },
});
