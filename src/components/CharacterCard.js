import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import Avatar from "./Avatar";

// خريطة ألوان البيوت — بما أن نسختك Slytherin، ستُستخدم الأولى دائماً
const HOUSE_COLORS = {
  Slytherin: { bg: "#0B3D2E", border: "#95D5B2", text: "#F1FAEE" },
  Gryffindor: { bg: "#5A0F14", border: "#E8B44A", text: "#FFF5E1" },
  Ravenclaw: { bg: "#0F1E3D", border: "#C0C0C0", text: "#EAF0FF" },
  Hufflepuff: { bg: "#3B2A0B", border: "#E8C547", text: "#FFF8E1" },
  default: { bg: "#2B2B2B", border: "#B0B0B0", text: "#FFFFFF" },
};

export default function CharacterCard({ item, onPress }) {
  const colors = HOUSE_COLORS[item.house] || HOUSE_COLORS.default;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.bg, borderColor: colors.border },
        pressed && { opacity: 0.85 },
      ]}
    >
      <Avatar uri={item.image} name={item.name} size={56} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={[styles.house, { color: colors.border }]}>{item.house}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginHorizontal: 14,
    marginVertical: 6,
  },
  info: { marginLeft: 12, flex: 1 },
  name: { fontSize: 16, fontWeight: "700" },
  house: { fontSize: 13, marginTop: 2 },
});