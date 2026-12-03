import React from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import Avatar from "../components/Avatar";
import { useSaved } from "../context/SavedContext";

function formatWand(wand) {
  if (!wand) return null;
  const parts = [];
  if (wand.wood && wand.wood.trim()) parts.push(wand.wood);
  if (wand.core && wand.core.trim()) parts.push(wand.core);
  if (wand.length !== null && wand.length !== undefined && wand.length !== "")
    parts.push(`${wand.length} inç`);
  return parts.length ? parts.join(", ") : null;
}

function Row({ label, value }) {
  if (value === null || value === undefined || value === "" || value === "null") return null;
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{String(value)}</Text>
    </View>
  );
}

export default function DetailScreen({ route }) {
  const { character } = route.params;   // ← route.params كما يشترط الأستاذ
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(character.id);
  const wandText = formatWand(character.wand);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.header}>
        <Avatar uri={character.image} name={character.name} size={110} />
        <Text style={styles.name}>{character.name}</Text>
        <Text style={styles.house}>{character.house}</Text>
      </View>

      <Row label="Aktör" value={character.actor} />
      <Row label="Tür" value={character.species} />
      <Row label="Doğum Tarihi" value={character.dateOfBirth} />
      <Row label="Patronus" value={character.patronus} />
      <Row label="Asa" value={wandText} />

      <Pressable
        onPress={() => toggleSaved(character)}
        style={[styles.btn, { backgroundColor: saved ? "#B00020" : "#2D6A4F" }]}
      >
        <Text style={styles.btnText}>
          {saved ? "Kaydedilenlerden çıkar" : "Kaydet"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#061F17" },
  header: { alignItems: "center", marginBottom: 20 },
  name: { color: "#F1FAEE", fontSize: 22, fontWeight: "800", marginTop: 10 },
  house: { color: "#95D5B2", fontSize: 14, marginTop: 4 },
  row: {
    backgroundColor: "#0B3D2E",
    borderColor: "#1B4332",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginVertical: 5,
  },
  label: { color: "#95D5B2", fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5 },
  value: { color: "#F1FAEE", fontSize: 16, marginTop: 3 },
  btn: { marginTop: 22, padding: 14, borderRadius: 12, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});