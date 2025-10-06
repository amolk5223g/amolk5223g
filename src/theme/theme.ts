import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6366F1',
    secondary: '#8B5CF6',
    tertiary: '#10B981',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#1E293B',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#6366F1',
    secondary: '#8B5CF6',
    tertiary: '#10B981',
    background: '#0F172A',
    surface: '#1E293B',
    text: '#F1F5F9',
  },
};
