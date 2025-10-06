import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert, Share } from 'react-native';
import { Text, Card, Avatar, Divider } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useGamification } from '../../context/GamificationContext';

export default function ProfileScreen({ navigation }: any) {
  const { state } = useGamification();

  const handleShare = async () => {
    try {
      const shareText = `🎓 My NeoNexus Progress!\n\n⭐ Level ${state.level}\n🔥 ${state.streak} Day Streak\n🏆 ${state.xp} Total XP\n🎯 ${state.achievements.length} Achievements\n\nJoin me on NeoNexus Student - Gamified Learning Platform!`;
      
      await Share.share({
        message: shareText,
        title: 'Share Progress',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share progress');
    }
  };

  const handleSync = () => {
    Alert.alert('Sync Complete', 'Your progress has been synced to the cloud! ☁️');
  };

  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.profileHeader}>
          <Avatar.Text
            size={80}
            label="A"
            style={styles.avatar}
            labelStyle={styles.avatarLabel}
          />
          <Text style={styles.name}>Alex Johnson</Text>
          <Text style={styles.email}>alex.johnson@student.com</Text>
        </View>

        {/* Level Info */}
        <View style={styles.levelInfo}>
          <View style={styles.levelBox}>
            <Icon name="star" size={24} color="#FCD34D" />
            <Text style={styles.levelValue}>Level {state.level}</Text>
          </View>
          <View style={styles.levelBox}>
            <Icon name="fire" size={24} color="#F59E0B" />
            <Text style={styles.levelValue}>{state.streak} Days</Text>
          </View>
          <View style={styles.levelBox}>
            <Icon name="trophy" size={24} color="#10B981" />
            <Text style={styles.levelValue}>{state.xp} XP</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Achievements Preview */}
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Recent Achievements</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Rewards')}>
                <Text style={styles.viewAll}>View All</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.achievements}>
              <View style={styles.achievementBadge}>
                <Text style={styles.achievementIcon}>🎯</Text>
              </View>
              <View style={styles.achievementBadge}>
                <Text style={styles.achievementIcon}>🔥</Text>
              </View>
              <View style={styles.achievementBadge}>
                <Text style={styles.achievementIcon}>🏆</Text>
              </View>
              <View style={styles.achievementBadge}>
                <Text style={styles.achievementIcon}>⭐</Text>
              </View>
              <View style={styles.achievementBadgePlus}>
                <Text style={styles.plusText}>+{state.achievements.length}</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Stats */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Icon name="book-open-variant" size={32} color="#6366F1" />
              <Text style={styles.statValue}>24</Text>
              <Text style={styles.statLabel}>Study Sessions</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Icon name="clock-outline" size={32} color="#10B981" />
              <Text style={styles.statValue}>12h</Text>
              <Text style={styles.statLabel}>Total Time</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Quick Actions */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Quick Actions</Text>
            
            <TouchableOpacity style={styles.actionItem} onPress={handleShare}>
              <Icon name="share-variant" size={24} color="#8B5CF6" />
              <Text style={styles.actionText}>Share Progress</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
            
            <Divider style={styles.divider} />
            
            <TouchableOpacity style={styles.actionItem} onPress={handleSync}>
              <Icon name="sync" size={24} color="#6366F1" />
              <Text style={styles.actionText}>Sync Data</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
            
            <Divider style={styles.divider} />
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => navigation.navigate('Rewards')}
            >
              <Icon name="trophy" size={24} color="#F59E0B" />
              <Text style={styles.actionText}>View Achievements</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
            
            <Divider style={styles.divider} />
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => navigation.navigate('Leaderboard')}
            >
              <Icon name="podium" size={24} color="#10B981" />
              <Text style={styles.actionText}>Leaderboard</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
            
            <Divider style={styles.divider} />
            
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={() => navigation.navigate('Quiz')}
            >
              <Icon name="help-circle" size={24} color="#8B5CF6" />
              <Text style={styles.actionText}>Take Quiz</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* Settings */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.cardTitle}>Settings</Text>
            
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => navigation.navigate('Settings')}
            >
              <Icon name="cog" size={24} color="#6366F1" />
              <Text style={styles.settingText}>App Settings</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
            
            <Divider style={styles.divider} />
            
            <TouchableOpacity style={styles.settingItem}>
              <Icon name="bell-outline" size={24} color="#64748B" />
              <Text style={styles.settingText}>Notifications</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
            
            <Divider style={styles.divider} />
            
            <TouchableOpacity style={styles.settingItem}>
              <Icon name="shield-account" size={24} color="#64748B" />
              <Text style={styles.settingText}>Privacy</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
            
            <Divider style={styles.divider} />
            
            <TouchableOpacity style={styles.settingItem}>
              <Icon name="help-circle-outline" size={24} color="#64748B" />
              <Text style={styles.settingText}>Help & Support</Text>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>NeoNexus Student v1.0.0</Text>
          <Text style={styles.appInfoSubtext}>Built with ❤️ for students</Text>
        </View>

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
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginBottom: 16,
  },
  avatarLabel: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  levelInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  levelBox: {
    alignItems: 'center',
  },
  levelValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 16,
  },
  viewAll: {
    fontSize: 14,
    color: '#6366F1',
    fontWeight: '600',
  },
  achievements: {
    flexDirection: 'row',
    gap: 12,
  },
  achievementBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#334155',
  },
  achievementBadgePlus: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementIcon: {
    fontSize: 24,
  },
  plusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#94A3B8',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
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
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  actionText: {
    flex: 1,
    fontSize: 15,
    color: '#E2E8F0',
    fontWeight: '500',
  },
  divider: {
    backgroundColor: '#334155',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  settingText: {
    flex: 1,
    fontSize: 15,
    color: '#E2E8F0',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  appInfoText: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  appInfoSubtext: {
    fontSize: 12,
    color: '#64748B',
  },
});
