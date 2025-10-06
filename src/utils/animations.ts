import { Animated, Easing } from 'react-native';

// Pulse Animation
export const createPulseAnimation = (animValue: Animated.Value) => {
  return Animated.loop(
    Animated.sequence([
      Animated.timing(animValue, {
        toValue: 1.1,
        duration: 1000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(animValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ])
  );
};

// Bounce Animation
export const createBounceAnimation = (animValue: Animated.Value) => {
  return Animated.spring(animValue, {
    toValue: 1,
    friction: 3,
    tension: 40,
    useNativeDriver: true,
  });
};

// Shake Animation
export const createShakeAnimation = (animValue: Animated.Value) => {
  return Animated.sequence([
    Animated.timing(animValue, { toValue: 10, duration: 50, useNativeDriver: true }),
    Animated.timing(animValue, { toValue: -10, duration: 50, useNativeDriver: true }),
    Animated.timing(animValue, { toValue: 10, duration: 50, useNativeDriver: true }),
    Animated.timing(animValue, { toValue: 0, duration: 50, useNativeDriver: true }),
  ]);
};

// XP Gain Animation
export const animateXPGain = (callback: () => void) => {
  setTimeout(callback, 300);
};
