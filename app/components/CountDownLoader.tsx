import { View, Text } from 'react-native';
import React, { useState, useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
} from 'react-native-reanimated';

export const CountdownLoader = () => {
  const [count, setCount] = useState(1);

  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  useEffect(() => {
    const interval = setInterval(() => {
      // 🔥 update React state (THIS FIXES YOUR ISSUE)
      setCount((prev) => (prev === 3 ? 1 : prev + 1));

      // 🔥 fade
      opacity.value = withSequence(
        withTiming(0, { duration: 150 }),
        withTiming(1, { duration: 250 })
      );

      // 🔥 scale (pulse)
      scale.value = withSequence(
        withTiming(1.4, { duration: 150 }),
        withTiming(1, { duration: 250 })
      );
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View className="flex-1 items-center justify-center bg-bg-primary">
      <Animated.Text style={animatedStyle} className="text-6xl font-bold text-text-primary">
        {count}
      </Animated.Text>

      <Text className="mt-4 text-sm text-text-secondary">Analyzing your outfit...</Text>
    </View>
  );
};
