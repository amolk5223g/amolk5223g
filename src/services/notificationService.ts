import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const notificationService = {
  async requestPermissions() {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  },

  async scheduleStudyReminder() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '📚 Time to Study!',
        body: "Don't break your streak! Start a study session now.",
        data: { screen: 'Pomodoro' },
      },
      trigger: {
        seconds: 60 * 60 * 2, // 2 hours from now
        repeats: false,
      },
    });
  },

  async scheduleQuizReminder() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🎯 Quiz Challenge!',
        body: 'Test your knowledge and earn more XP!',
        data: { screen: 'Quiz' },
      },
      trigger: {
        hour: 18,
        minute: 0,
        repeats: true,
      },
    });
  },

  async scheduleStreakReminder() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🔥 Keep Your Streak!',
        body: "You're on a roll! Study today to maintain your streak.",
        data: { screen: 'Home' },
      },
      trigger: {
        hour: 20,
        minute: 0,
        repeats: true,
      },
    });
  },

  async cancelAllNotifications() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  },
};
