import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

export default function Avatar({ uri, name, size = 56 }) {
  const initial = name ? name.trim().charAt(0).toUpperCase() : "?";
  if (uri && uri.length > 0) {
    return (
      <Image
        source={{ uri }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
      />
    );
  }
  return (
    <View style={[styles.fallback, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.initial, { fontSize: size * 0.45 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: "#1B4332",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#95D5B2",
  },
  initial: { color: "#D8F3DC", fontWeight: "700" },
});