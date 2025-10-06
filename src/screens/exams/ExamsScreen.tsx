import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, FAB, Chip, ProgressBar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const mockExams = [
  { 
    id: '1', 
    title: 'Mathematics Final', 
    subject: 'Math', 
    date: '2025-10-15', 
    time: '10:00 AM',
    duration: '2 hours',
    chapters: ['1-5'],
    daysLeft: 9,
    prepared: 60,
    color: '#6366F1' 
  },
  { 
    id: '2', 
    title: 'Physics Midterm', 
    subject: 'Science', 
    date: '2025-10-18', 
    time: '2:00 PM',
    duration: '1.5 hours',
    chapters: ['1-3'],
    daysLeft: 12,
    prepared: 40,
    color: '#10B981' 
  },
  { 
    id: '3', 
    title: 'History Quiz', 
    subject: 'History', 
    date: '2025-10-10', 
    time: '11:00 AM',
    duration: '1 hour',
    chapters: ['Chapter 7'],
    daysLeft: 4,
    prepared: 80,
    color: '#EC4899' 
  },
];

export default function ExamsScreen() {
  const [filter, setFilter] = useState('all');

  const stats = {
    total: mockExams.length,
    thisWeek: 1,
    thisMonth: 3,
    avgPrep: 60,
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Exams 📖</Text>
        <Text style={styles.headerSubtitle}>Prepare and ace your tests</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Stats Cards */}
        <View style={styles.statsRow}>
          <StatCard icon="file-document" value={stats.total} label="Total" color="#6366F1" />
          <StatCard icon="calendar-week" value={stats.thisWeek} label="This Week" color="#F59E0B" />
          <StatCard icon="calendar-month" value={stats.thisMonth} label="This Month" color="#10B981" />
          <StatCard icon="chart-line" value={`${stats.avgPrep}%`} label="Avg Prep" color="#EC4899" />
        </View>

        {/* Upcoming Exams */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Exams</Text>
          {mockExams.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}
        </View>

        {/* Study Tips */}
        <Card style={styles.tipsCard}>
          <Card.Content>
            <View style={styles.tipsHeader}>
              <Icon name="lightbulb" size={24} color="#F59E0B" />
              <Text style={styles.tipsTitle}>Exam Preparation Tips</Text>
            </View>
            <Text style={styles.tipText}>• Start studying 2 weeks before</Text>
            <Text style={styles.tipText}>• Create a study schedule</Text>
            <Text style={styles.tipText}>• Take practice tests</Text>
            <Text style={styles.tipText}>• Get 7-8 hours of sleep</Text>
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => alert('Add Exam - Coming Soon!')}
        color="#FFFFFF"
      />
    </View>
  );
}

function StatCard({ icon, value, label, color }: any) {
  return (
    <Card style={styles.statCard}>
      <Card.Content style={styles.statContent}>
        <Icon name={icon} size={20} color={color} />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </Card.Content>
    </Card>
  );
}

function ExamCard({ exam }: any) {
  const getUrgencyColor = (days: number) => {
    if (days <= 3) return '#EF4444';
    if (days <= 7) return '#F59E0B';
    return '#10B981';
  };

  return (
    <Card style={styles.examCard}>
      <Card.Content>
        <View style={styles.examHeader}>
          <View style={[styles.examIcon, { backgroundColor: exam.color + '20' }]}>
            <Icon name="file-document-edit" size={28} color={exam.color} />
          </View>
          <View style={styles.examInfo}>
            <Text style={styles.examTitle}>{exam.title}</Text>
            <View style={styles.examMeta}>
              <Icon name="calendar" size={14} color="#94A3B8" />
              <Text style={styles.examDate}>{exam.date}</Text>
              <Icon name="clock-outline" size={14} color="#94A3B8" style={{ marginLeft: 12 }} />
              <Text style={styles.examTime}>{exam.time}</Text>
            </View>
            <Chip mode="outlined" style={styles.subjectChip} textStyle={styles.subjectChipText}>
              {exam.subject} • {exam.duration}
            </Chip>
          </View>
        </View>

        <View style={styles.daysLeftContainer}>
          <View style={[styles.daysLeftBadge, { backgroundColor: getUrgencyColor(exam.daysLeft) + '20' }]}>
            <Icon name="calendar-clock" size={16} color={getUrgencyColor(exam.daysLeft)} />
            <Text style={[styles.daysLeftText, { color: getUrgencyColor(exam.daysLeft) }]}>
              {exam.daysLeft} days left
            </Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Preparation: {exam.prepared}%</Text>
          <ProgressBar progress={exam.prepared / 100} color="#6366F1" style={styles.progressBar} />
        </View>

        <View style={styles.chaptersContainer}>
          <Text style={styles.chaptersLabel}>Chapters: {exam.chapters.join(', ')}</Text>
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
    padding: 10,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginTop: 6,
  },
  statLabel: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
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
  examCard: {
    backgroundColor: '#1E293B',
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  examHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  examIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  examInfo: {
    flex: 1,
  },
  examTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 6,
  },
  examMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  examDate: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 4,
  },
  examTime: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 4,
  },
  subjectChip: {
    alignSelf: 'flex-start',
    height: 24,
    borderColor: '#334155',
  },
  subjectChipText: {
    fontSize: 11,
    color: '#94A3B8',
    marginVertical: 0,
  },
  daysLeftContainer: {
    marginBottom: 12,
  },
  daysLeftBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  daysLeftText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 6,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#334155',
  },
  chaptersContainer: {
    marginTop: 4,
  },
  chaptersLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontStyle: 'italic',
  },
  tipsCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 20,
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
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#6366F1',
  },
});
