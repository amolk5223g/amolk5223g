import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider } from 'react-native-paper';
import { lightTheme, darkTheme } from './src/theme/theme';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { GamificationProvider } from './src/context/GamificationContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Auth screens
import FakeLoginScreen from './src/screens/auth/FakeLoginScreen';
import OnboardingScreen from './src/screens/onboarding/OnboardingScreen';

// Dashboard screens
import HomeScreen from './src/screens/dashboard/HomeScreen';
import AnalyticsScreen from './src/screens/dashboard/AnalyticsScreen';
import ChatbotScreen from './src/screens/chatbot/ChatbotScreen';
import ProfileScreen from './src/screens/dashboard/ProfileScreen';

// Feature screens
import FocusModeScreen from './src/screens/focus/FocusModeScreen';
import StudyVaultScreen from './src/screens/vault/StudyVaultScreen';
import CalendarScreen from './src/screens/calendar/CalendarScreen';
import HomeworkScreen from './src/screens/homework/HomeworkScreen';
import ExamsScreen from './src/screens/exams/ExamsScreen';
import LeaderboardScreen from './src/screens/leaderboard/LeaderboardScreen';
import StudyLinkScreen from './src/screens/studylink/StudyLinkScreen';
import RewardsScreen from './src/screens/rewards/RewardsScreen';
import PomodoroScreen from './src/screens/pomodoro/PomodoroScreen';
import QuizScreen from './src/screens/quiz/QuizScreen';
import SettingsScreen from './src/screens/settings/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const navigationTheme = {
  dark: true,
  colors: {
    primary: '#6366F1',
    background: '#0F172A',
    card: '#1E293B',
    text: '#F1F5F9',
    border: '#334155',
    notification: '#6366F1',
  },
};

// Home Stack with all feature screens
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
      <Stack.Screen 
        name="Pomodoro" 
        component={PomodoroScreen}
        options={{ title: 'Pomodoro Timer' }}
      />
      <Stack.Screen 
        name="Quiz" 
        component={QuizScreen}
        options={{ title: 'Quiz Challenge' }}
      />
      <Stack.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
    </Stack.Navigator>
  );
}

// Main Tabs
function MainTabs() {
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

function AppContent() {
  const { isDark } = useTheme();
  const [showLogin, setShowLogin] = useState<boolean | null>(null);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const hasLoggedIn = await AsyncStorage.getItem('hasLoggedIn');
      const onboardingComplete = await AsyncStorage.getItem('onboardingComplete');
      
      if (!hasLoggedIn) {
        setShowLogin(true);
      } else if (!onboardingComplete) {
        setShowLogin(false);
        setShowOnboarding(true);
      } else {
        setShowLogin(false);
        setShowOnboarding(false);
      }
    } catch (error) {
      setShowLogin(true);
    }
  };

  const handleLoginComplete = async () => {
    await AsyncStorage.setItem('hasLoggedIn', 'true');
    const onboardingComplete = await AsyncStorage.getItem('onboardingComplete');
    
    if (!onboardingComplete) {
      setShowLogin(false);
      setShowOnboarding(true);
    } else {
      setShowLogin(false);
      setShowOnboarding(false);
    }
  };

  const handleOnboardingComplete = async () => {
    await AsyncStorage.setItem('onboardingComplete', 'true');
    setShowOnboarding(false);
  };

  // Loading state
  if (showLogin === null) {
    return null;
  }

  // Show login screen
  if (showLogin) {
    return <FakeLoginScreen onLogin={handleLoginComplete} />;
  }

  // Show onboarding
  if (showOnboarding) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  // Show main app
  return (
    <GamificationProvider>
      <PaperProvider theme={isDark ? darkTheme : lightTheme}>
        <NavigationContainer theme={navigationTheme}>
          <MainTabs />
        </NavigationContainer>
      </PaperProvider>
    </GamificationProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
