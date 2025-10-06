import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Text, Card, Divider } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen({ navigation }: any) {
  const { isDark, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [autoSave, setAutoSave] = useState(true);

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'Are you sure you want to clear all cached data?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'Cache cleared successfully');
          },
        },
      ]
    );
  };

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'This will delete ALL your progress. Are you absolutely sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            Alert.alert('Reset Complete', 'All progress has been reset. Please restart the app.');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#6366F1', '#8B5CF6']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Settings ⚙️</Text>
        <Text style={styles.headerSubtitle}>Customize your experience</Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {/* Appearance */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Appearance</Text>
            
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="theme-light-dark" size={24} color="#6366F1" />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Dark Mode</Text>
                  <Text style={styles.settingDescription}>Use dark theme</Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#CBD5E1', true: '#6366F1' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </Card.Content>
        </Card>

        {/* Notifications */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Notifications</Text>
            
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="bell" size={24} color="#10B981" />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Push Notifications</Text>
                  <Text style={styles.settingDescription}>Get study reminders</Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#CBD5E1', true: '#10B981' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <Divider style={styles.divider} />

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="volume-high" size={24} color="#F59E0B" />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Sound Effects</Text>
                  <Text style={styles.settingDescription}>Play sounds for actions</Text>
                </View>
              </View>
              <Switch
                value={soundEffects}
                onValueChange={setSoundEffects}
                trackColor={{ false: '#CBD5E1', true: '#F59E0B' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </Card.Content>
        </Card>

        {/* Data & Storage */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Data & Storage</Text>
            
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="content-save" size={24} color="#8B5CF6" />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Auto-Save</Text>
                  <Text style={styles.settingDescription}>Save progress automatically</Text>
                </View>
              </View>
              <Switch
                value={autoSave}
                onValueChange={setAutoSave}
                trackColor={{ false: '#CBD5E1', true: '#8B5CF6' }}
                thumbColor="#FFFFFF"
              />
            </View>

            <Divider style={styles.divider} />

            <TouchableOpacity style={styles.settingItem} onPress={handleClearCache}>
              <View style={styles.settingLeft}>
                <Icon name="broom" size={24} color="#64748B" />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Clear Cache</Text>
                  <Text style={styles.settingDescription}>Free up storage space</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* About */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>About</Text>
            
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="information" size={24} color="#6366F1" />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>App Version</Text>
                  <Text style={styles.settingDescription}>1.0.0 (Build 1)</Text>
                </View>
              </View>
            </TouchableOpacity>

            <Divider style={styles.divider} />

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="file-document" size={24} color="#10B981" />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Privacy Policy</Text>
                  <Text style={styles.settingDescription}>View our privacy policy</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>

            <Divider style={styles.divider} />

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name="scale-balance" size={24} color="#F59E0B" />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Terms of Service</Text>
                  <Text style={styles.settingDescription}>Read our terms</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={24} color="#94A3B8" />
            </TouchableOpacity>
          </Card.Content>
        </Card>

        {/* Danger Zone */}
        <Card style={[styles.card, styles.dangerCard]}>
          <Card.Content>
            <Text style={styles.dangerTitle}>Danger Zone</Text>
            
            <TouchableOpacity style={styles.settingItem} onPress={handleResetProgress}>
              <View style={styles.settingLeft}>
                <Icon name="alert-circle" size={24} color="#EF4444" />
                <View style={styles.settingText}>
                  <Text style={[styles.settingLabel, { color: '#EF4444' }]}>Reset All Progress</Text>
                  <Text style={styles.settingDescription}>Delete all data permanently</Text>
                </View>
              </View>
              <Icon name="chevron-right" size={24} color="#EF4444" />
            </TouchableOpacity>
          </Card.Content>
        </Card>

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
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    color: '#94A3B8',
  },
  divider: {
    backgroundColor: '#334155',
    marginVertical: 8,
  },
  dangerCard: {
    borderColor: '#EF4444',
  },
  dangerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EF4444',
    marginBottom: 16,
  },
});
