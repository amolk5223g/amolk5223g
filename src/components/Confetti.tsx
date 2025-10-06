import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Confetti({ show, onComplete }: { show: boolean; onComplete?: () => void }) {
  const confettiPieces = Array(50).fill(0).map(() => ({
    x: useRef(new Animated.Value(Math.random() * width)).current,
    y: useRef(new Animated.Value(-20)).current,
    rotate: useRef(new Animated.Value(0)).current,
    scale: useRef(new Animated.Value(0)).current,
  }));

  useEffect(() => {
    if (show) {
      const animations = confettiPieces.map((piece, index) =>
        Animated.parallel([
          Animated.timing(piece.y, {
            toValue: height + 100,
            duration: 2000 + Math.random() * 1000,
            delay: index * 20,
            useNativeDriver: true,
          }),
          Animated.timing(piece.rotate, {
            toValue: Math.random() * 720,
            duration: 2000,
            delay: index * 20,
            useNativeDriver: true,
          }),
          Animated.spring(piece.scale, {
            toValue: 1,
            delay: index * 20,
            useNativeDriver: true,
          }),
        ])
      );

      Animated.stagger(0, animations).start(() => {
        onComplete?.();
      });
    }
  }, [show]);

  if (!show) return null;

  return (
    <View style={styles.container} pointerEvents="none">
      {confettiPieces.map((piece, index) => (
        <Animated.View
          key={index}
          style={[
            styles.confetti,
            {
              backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'][index % 5],
              transform: [
                { translateX: piece.x },
                { translateY: piece.y },
                { rotate: piece.rotate.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] }) },
                { scale: piece.scale },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
  },
  confetti: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
