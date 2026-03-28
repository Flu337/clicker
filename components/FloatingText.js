import React, { useRef, useEffect } from "react";
import { StyleSheet, Text, Animated } from "react-native";

export default function FloatingText({ x, y, value }) {
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const translateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -150],
  });
  const opacity = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1, 0],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.floatingContainer,
        { left: x - 25, top: y - 25, opacity, transform: [{ translateY }] },
      ]}
    >
      <Text style={styles.floatingText}>+{value}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  floatingContainer: { position: "absolute", zIndex: 9999 },
  floatingText: {
    fontSize: 40,
    fontWeight: "900",
    color: "#ffffff",
    textShadowColor: "#979797",
    textShadowRadius: 10,
  },
});
