import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, Chip } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function FocusModeScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Icon name="brain" size={80} color="#FFFFFF" />
        <Text style={styles.heroTitle}>AI-Powered Focus Mode</Text>
        <Text style={styles.heroSubtitle}>
          Revolutionary attention tracking and adaptive learning
        </Text>
        <Chip
          mode="flat"
          style={styles.comingSoonChip}
          textStyle={styles.comingSoonText}
        >
          Coming Soon in Full Version
        </Chip>
      </LinearGradient>

      {/* Features Grid */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Key Features</Text>

        <FeatureCard
          icon="eye-check"
          title="Real-Time Attention Tracking"
          description="AI monitors your focus levels using camera-based gesture recognition and provides instant feedback"
          color="#6366F1"
        />

        <FeatureCard
          icon="gesture-tap"
          title="Gesture Recognition"
          description="Detects hand raises, confusion, note-taking, and distraction patterns to understand your engagement"
          color="#10B981"
        />

        <FeatureCard
          icon="microphone"
          title="Voice Assistant"
          description="Hands-free voice commands during study sessions with context-aware responses"
          color="#F59E0B"
        />

        <FeatureCard
          icon="chart-line"
          title="Focus Score Analytics"
          description="Get detailed insights into your attention patterns, peak focus times, and improvement areas"
          color="#EC4899"
        />

        <FeatureCard
          icon="brain"
          title="Adaptive Learning"
          description="AI adjusts difficulty and pacing based on your real-time engagement and performance"
          color="#8B5CF6"
        />

        <FeatureCard
          icon="bell-alert"
          title="Smart Alerts"
          description="Intelligent notifications when attention drops, with personalized re-engagement prompts"
          color="#14B8A6"
        />
      </View>

      {/* Tech Stack */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Powered By</Text>
        <Card style={styles.techCard}>
          <Card.Content>
            <View style={styles.techRow}>
              <TechBadge icon="google" label="Teachable Machine" />
              <TechBadge icon="eye" label="OpenCV.js" />
            </View>
            <View style={styles.techRow}>
              <TechBadge icon="brain" label="TensorFlow.js" />
              <TechBadge icon="video" label="Expo Camera" />
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* How It Works */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>How It Works</Text>
        <Card style={styles.stepsCard}>
          <Card.Content>
            <StepItem
              number="1"
              title="Start Focus Session"
              description="Launch the focus mode and position yourself in front of the camera"
            />
            <StepItem
              number="2"
              title="AI Monitors Engagement"
              description="Real-time analysis of your attention, gestures, and facial expressions"
            />
            <StepItem
              number="3"
              title="Get Live Feedback"
              description="Receive instant alerts and suggestions to maintain optimal focus"
            />
            <StepItem
              number="4"
              title="Review Analytics"
              description="View detailed session reports with actionable improvement insights"
            />
          </Card.Content>
        </Card>
      </View>

      {/* Call to Action */}
      <View style={styles.ctaContainer}>
        <Card style={styles.ctaCard}>
          <LinearGradient
            colors={['#6366F1', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaGradient}
          >
            <Icon name="rocket-launch" size={48} color="#FFFFFF" />
            <Text style={styles.ctaTitle}>This Feature is In Development</Text>
            <Text style={styles.ctaText}>
              Focus Mode will be available in the next version with full ML integration, camera support, and real-time analytics
            </Text>
            <Button
              mode="contained"
              buttonColor="rgba(255,255,255,0.2)"
              textColor="#FFFFFF"
              onPress={() => navigation.goBack()}
              style={styles.ctaButton}
            >
              Back to Dashboard
            </Button>
          </LinearGradient>
        </Card>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description, color }: any) {
  return (
    <Card style={styles.featureCard}>
      <Card.Content>
        <View style={styles.featureHeader}>
          <View style={[styles.iconCircle, { backgroundColor: color + '20' }]}>
            <Icon name={icon} size={28} color={color} />
          </View>
          <Text style={styles.featureTitle}>{title}</Text>
        </View>
        <Text style={styles.featureDescription}>{description}</Text>
      </Card.Content>
    </Card>
  );
}

// Tech Badge Component
function TechBadge({ icon, label }: any) {
  return (
    <View style={styles.techBadge}>
      <Icon name={icon} size={20} color="#6366F1" />
      <Text style={styles.techLabel}>{label}</Text>
    </View>
  );
}

// Step Item Component
function StepItem({ number, title, description }: any) {
  return (
    <View style={styles.stepItem}>
      <View style={styles.stepNumber}>
        <Text style={styles.stepNumberText}>{number}</Text>
      </View>
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>{title}</Text>
        <Text style={styles.stepDescription}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  hero: {
    alignItems: 'center',
    padding: 40,
    paddingTop: 32,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  comingSoonChip: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  comingSoonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 16,
  },
  featureCard: {
    backgroundColor: '#1E293B',
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
    flex: 1,
  },
  featureDescription: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
  techCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  techRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 8,
  },
  techBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#334155',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  techLabel: {
    fontSize: 13,
    color: '#E2E8F0',
    marginLeft: 8,
    fontWeight: '600',
  },
  stepsCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
  },
  ctaContainer: {
    padding: 16,
  },
  ctaCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  ctaGradient: {
    padding: 32,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 16,
    textAlign: 'center',
  },
  ctaText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 12,
    textAlign: 'center',
    lineHeight: 20,
  },
  ctaButton: {
    marginTop: 20,
  },
});
