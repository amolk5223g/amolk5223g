import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Import all screens
import HomeScreen from '../screens/dashboard/HomeScreen';
import AnalyticsScreen from '../screens/dashboard/AnalyticsScreen';
import ChatbotScreen from '../screens/chatbot/ChatbotScreen';
import ProfileScreen from '../screens/dashboard/ProfileScreen';
import FocusModeScreen from '../screens/focus/FocusModeScreen';
import StudyVaultScreen from '../screens/vault/StudyVaultScreen';
import CalendarScreen from '../screens/calendar/CalendarScreen';
import HomeworkScreen from '../screens/homework/HomeworkScreen';
import ExamsScreen from '../screens/exams/ExamsScreen';
import LeaderboardScreen from '../screens/leaderboard/LeaderboardScreen';
import StudyLinkScreen from '../screens/studylink/StudyLinkScreen';
import RewardsScreen from '../screens/rewards/RewardsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Home Stack with all sub-screens
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1E293B' },
        headerTintColor: '#F1F5F9',
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="FocusMode" 
        component={FocusModeScreen}
        options={{ title: 'Focus Mode' }}
      />
      <Stack.Screen 
        name="StudyVault" 
        component={StudyVaultScreen}
        options={{ title: 'Study Vault' }}
      />
      <Stack.Screen 
        name="Calendar" 
        component={CalendarScreen}
        options={{ title: 'Calendar' }}
      />
      <Stack.Screen 
        name="Homework" 
        component={HomeworkScreen}
        options={{ title: 'Homework' }}
      />
      <Stack.Screen 
        name="Exams" 
        component={ExamsScreen}
        options={{ title: 'Exams' }}
      />
      <Stack.Screen 
        name="Leaderboard" 
        component={LeaderboardScreen}
        options={{ title: 'Leaderboard' }}
      />
      <Stack.Screen 
        name="StudyLink" 
        component={StudyLinkScreen}
        options={{ title: 'StudyLink' }}
      />
      <Stack.Screen 
        name="Rewards" 
        component={RewardsScreen}
        options={{ title: 'Rewards' }}
      />
    </Stack.Navigator>
  );
}

export default function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#6366F1',
        tabBarInactiveTintColor: '#64748B',
        headerShown: true,
        headerStyle: {
          backgroundColor: '#1E293B',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: '#334155',
        },
        headerTintColor: '#F1F5F9',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarStyle: {
          backgroundColor: '#1E293B',
          borderTopColor: '#334155',
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
          title: 'Dashboard',
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="chart-line" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="AI Tutor"
        component={ChatbotScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="robot" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="account" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
