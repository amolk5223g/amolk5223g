import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, FAB, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Mock calendar events
const mockEvents = [
  { id: '1', title: 'Math Quiz', date: '2025-10-07', time: '10:00 AM', type: 'exam', subject: 'Math', color: '#6366F1' },
  { id: '2', title: 'Science Project Due', date: '2025-10-08', time: '2:00 PM', type: 'homework', subject: 'Science', color: '#10B981' },
  { id: '3', title: 'History Presentation', date: '2025-10-09', time: '11:00 AM', type: 'presentation', subject: 'History', color: '#EC4899' },
  { id: '4', title: 'English Essay', date: '2025-10-10', time: '5:00 PM', type: 'homework', subject: 'English', color: '#F59E0B' },
  { id: '5', title: 'Chemistry Lab', date: '2025-10-11', time: '9:00 AM', type: 'class', subject: 'Science', color: '#10B981' },
];

const eventTypes = ['All', 'Exam', 'Homework', 'Class', 'Presentation'];

export default function CalendarScreen() {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const filteredEvents = mockEvents.filter((event) => 
    selectedType === 'All' || event.type === selectedType.toLowerCase()
  );

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'exam': return 'file-document-edit';
      case 'homework': return 'book-open-variant';
      case 'class': return 'school';
      case 'presentation': return 'presentation';
      default: return 'calendar';
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Calendar 📅</Text>
        <Text style={styles.headerSubtitle}>Stay on top of your schedule</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Mini Calendar Preview */}
        <Card style={styles.calendarCard}>
          <Card.Content>
            <Text style={styles.monthYear}>October 2025</Text>
            <View style={styles.weekDays}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <Text key={day} style={styles.weekDay}>{day}</Text>
              ))}
            </View>
            <View style={styles.datesGrid}>
              {[...Array(7)].map((_, i) => (
                <TouchableOpacity key={i} style={styles.dateCell}>
                  <Text style={[styles.dateText, i === 6 && styles.todayDate]}>
                    {i + 6}
                  </Text>
                  {i === 6 && <View style={styles.todayDot} />}
                </TouchableOpacity>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* Event Type Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
          {eventTypes.map((type) => (
            <Chip
              key={type}
              mode={selectedType === type ? 'flat' : 'outlined'}
              selected={selectedType === type}
              onPress={() => setSelectedType(type)}
              style={[styles.filterChip, selectedType === type && styles.filterChipSelected]}
              textStyle={styles.filterChipText}
            >
              {type}
            </Chip>
          ))}
        </ScrollView>

        {/* Upcoming Events */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} icon={getEventIcon(event.type)} />
          ))}
        </View>
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => alert('Add Event - Coming Soon!')}
        color="#FFFFFF"
      />
    </View>
  );
}

function EventCard({ event, icon }: any) {
  return (
    <TouchableOpacity activeOpacity={0.8}>
      <Card style={styles.eventCard}>
        <Card.Content>
          <View style={styles.eventContent}>
            <View style={[styles.eventIcon, { backgroundColor: event.color + '20' }]}>
              <Icon name={icon} size={24} color={event.color} />
            </View>
            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <View style={styles.eventMeta}>
                <Icon name="calendar" size={14} color="#94A3B8" />
                <Text style={styles.eventDate}>{event.date}</Text>
                <Icon name="clock-outline" size={14} color="#94A3B8" style={{ marginLeft: 12 }} />
                <Text style={styles.eventTime}>{event.time}</Text>
              </View>
              <Chip mode="outlined" style={styles.subjectChip} textStyle={styles.subjectChipText}>
                {event.subject}
              </Chip>
            </View>
            <Icon name="chevron-right" size={20} color="#64748B" />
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
  calendarCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  monthYear: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 16,
    textAlign: 'center',
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  weekDay: {
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
    width: 40,
    textAlign: 'center',
  },
  datesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  dateCell: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 14,
    color: '#E2E8F0',
  },
  todayDate: {
    color: '#6366F1',
    fontWeight: 'bold',
  },
  todayDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#6366F1',
    marginTop: 2,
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
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 12,
  },
  eventCard: {
    backgroundColor: '#1E293B',
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  eventContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 6,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  eventDate: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 4,
  },
  eventTime: {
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
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#6366F1',
  },
});
