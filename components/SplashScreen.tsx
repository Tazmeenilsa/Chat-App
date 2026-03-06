import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface SplashScreenProps {
  onAnimationFinish: () => void;
}

export default function SplashScreen({ onAnimationFinish }: SplashScreenProps) {
  const iconScale = useSharedValue(0.5);
  const iconOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(20);

  useEffect(() => {
    // 1. Icon appears and slightly bounces
    iconOpacity.value = withTiming(1, { duration: 600 });
    iconScale.value = withSequence(
      withSpring(1.2, { damping: 10, stiffness: 100 }),
      withSpring(1, { damping: 10, stiffness: 100 })
    );

    // 2. Text fades up after icon animation starts
    setTimeout(() => {
      textOpacity.value = withTiming(1, { duration: 800 });
      textTranslateY.value = withTiming(0, { duration: 800 }, (finished) => {
        if (finished) {
          // 3. Hold the screen for a bit, then notify parent to hide the splash screen
          setTimeout(() => {
            runOnJS(onAnimationFinish)();
          }, 1500);
        }
      });
    }, 400);
  }, []);

  const animatedIconStyle = useAnimatedStyle(() => ({
    opacity: iconOpacity.value,
    transform: [{ scale: iconScale.value }],
  }));

  const animatedTextStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.iconContainer, animatedIconStyle]}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name="chat-processing" size={64} color="#FFF" />
        </View>
      </Animated.View>
      <Animated.Text style={[styles.appName, animatedTextStyle]}>
        Chit Chatter
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FF6B6B', // Vibrant playful coral
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  iconContainer: {
    marginBottom: 20,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#9B51E0', // Contrast vibrant purple
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  appName: {
    fontSize: 42,
    fontWeight: '800', // Extra bold for a playful look
    color: '#FFF',
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
