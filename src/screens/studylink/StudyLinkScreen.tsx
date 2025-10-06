import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, FAB, Avatar, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const mockGroups = [
  { 
    id: '1', 
    name: 'Math Study Squad', 
    subject: 'Math', 
    members: 12, 
    active: 5,
    avatar: '📐',
    lastActivity: '2 hours ago',
    color: '#6366F1' 
  },
  { 
    id: '2', 
    name: 'Science Explorers', 
    subject: 'Science', 
    members: 8, 
    active: 3,
    avatar: '🔬',
    lastActivity: '1 hour ago',
    color: '#10B981' 
  },
  { 
    id: '3', 
    name: 'History Buffs', 
    subject: 'History', 
    members: 15, 
    active: 7,
    avatar: '📚',
    lastActivity: '30 min ago',
    color: '#EC4899' 
  },
];

const mockFriends = [
  { id: '1', name: 'Sarah Chen', avatar: 'SC', status: 'online', studying: 'Math', xp: 3450, color: '#6366F1' },
  { id: '2', name: 'Mike Williams', avatar: 'MW', status: 'online', studying: 'Science', xp: 2100, color: '#10B981' },
  { id: '3', name: 'Emily Davis', avatar: 'ED', status: 'offline', studying: null, xp: 1980, color: '#94A3B8' },
];

export default function StudyLinkScreen() {
  const [activeTab, setActiveTab] = useState('groups');

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>StudyLink 🔗</Text>
        <Text style={styles.headerSubtitle}>Connect and learn together</Text>
      </LinearGradient>

      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'groups' && styles.tabActive]}
          onPress={() => setActiveTab('groups')}
        >
          <Icon name="account-group" size={20} color={activeTab === 'groups' ? '#6366F1' : '#94A3B8'} />
          <Text style={[styles.tabText, activeTab === 'groups' && styles.tabTextActive]}>Groups</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'friends' && styles.tabActive]}
          onPress={() => setActiveTab('friends')}
        >
          <Icon name="account-multiple" size={20} color={activeTab === 'friends' ? '#6366F1' : '#94A3B8'} />
          <Text style={[styles.tabText, activeTab === 'friends' && styles.tabTextActive]}>Friends</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {activeTab === 'groups' ? (
          <>
            <View style={styles.statsRow}>
              <StatCard icon="account-group" value="3" label="Joined" color="#6366F1" />
              <StatCard icon="account-multiple" value="35" label="Members" color="#10B981" />
              <StatCard icon="chart-line" value="24" label="Active" color="#F59E0B" />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Your Study Groups</Text>
              {mockGroups.map((group) => (
                <GroupCard key={group.id} group={group} />
              ))}
            </View>
          </>
        ) : (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Study Friends</Text>
              {mockFriends.map((friend) => (
                <FriendCard key={friend.id} friend={friend} />
              ))}
            </View>
          </>
        )}
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => alert(activeTab === 'groups' ? 'Create Group' : 'Add Friend')}
        color="#FFFFFF"
      />
    </View>
  );
}

function StatCard({ icon, value, label, color }: any) {
  return (
    <Card style={styles.statCard}>
      <Card.Content style={styles.statContent}>
        <Icon name={icon} size={24} color={color} />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </Card.Content>
    </Card>
  );
}

function GroupCard({ group }: any) {
  return (
    <TouchableOpacity activeOpacity={0.8}>
      <Card style={styles.groupCard}>
        <Card.Content>
          <View style={styles.groupContent}>
            <View style={[styles.groupAvatar, { backgroundColor: group.color + '20' }]}>
              <Text style={styles.groupEmoji}>{group.avatar}</Text>
            </View>
            <View style={styles.groupInfo}>
              <Text style={styles.groupName}>{group.name}</Text>
              <View style={styles.groupMeta}>
                <Icon name="account" size={14} color="#94A3B8" />
                <Text style={styles.groupMetaText}>{group.members} members</Text>
                <Icon name="circle" size={8} color="#10B981" style={{ marginLeft: 12 }} />
                <Text style={styles.groupMetaText}>{group.active} online</Text>
              </View>
              <View style={styles.groupFooter}>
                <Chip mode="outlined" style={styles.subjectChip} textStyle={styles.subjectChipText}>
                  {group.subject}
                </Chip>
                <Text style={styles.lastActivity}>{group.lastActivity}</Text>
              </View>
            </View>
            <Icon name="chevron-right" size={20} color="#64748B" />
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

function FriendCard({ friend }: any) {
  return (
    <TouchableOpacity activeOpacity={0.8}>
      <Card style={styles.friendCard}>
        <Card.Content>
          <View style={styles.friendContent}>
            <View style={styles.friendLeft}>
              <View style={styles.avatarContainer}>
                <Avatar.Text size={48} label={friend.avatar} style={{ backgroundColor: friend.color }} />
                <View style={[styles.statusDot, friend.status === 'online' && styles.statusOnline]} />
              </View>
              <View style={styles.friendInfo}>
                <Text style={styles.friendName}>{friend.name}</Text>
                {friend.studying ? (
                  <View style={styles.studying}>
                    <Icon name="book-open-variant" size={12} color="#6366F1" />
                    <Text style={styles.studyingText}>Studying {friend.studying}</Text>
                  </View>
                ) : (
                  <Text style={styles.offlineText}>Offline</Text>
                )}
                <Text style={styles.friendXP}>{friend.xp} XP</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.messageButton}>
              <Icon name="message-text" size={20} color="#6366F1" />
            </TouchableOpacity>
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
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    margin: 16,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#6366F120',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
    marginLeft: 8,
  },
  tabTextActive: {
    color: '#6366F1',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statContent: {
    alignItems: 'center',
    padding: 12,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 4,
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
  groupCard: {
    backgroundColor: '#1E293B',
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  groupContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupAvatar: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  groupEmoji: {
    fontSize: 28,
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 6,
  },
  groupMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  groupMetaText: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 4,
  },
  groupFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  subjectChip: {
    height: 24,
    borderColor: '#334155',
  },
  subjectChipText: {
    fontSize: 11,
    color: '#94A3B8',
    marginVertical: 0,
  },
  lastActivity: {
    fontSize: 11,
    color: '#64748B',
    fontStyle: 'italic',
  },
  friendCard: {
    backgroundColor: '#1E293B',
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  friendContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  friendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#64748B',
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: '#1E293B',
  },
  statusOnline: {
    backgroundColor: '#10B981',
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  studying: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  studyingText: {
    fontSize: 12,
    color: '#6366F1',
    marginLeft: 4,
  },
  offlineText: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 4,
  },
  friendXP: {
    fontSize: 11,
    color: '#64748B',
  },
  messageButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6366F120',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#6366F1',
  },
});
