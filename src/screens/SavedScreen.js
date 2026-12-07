import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import CharacterCard from "../components/CharacterCard";
import { useSaved } from "../context/SavedContext";

export default function SavedScreen({ navigation }) {
  const { saved } = useSaved();

  if (saved.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Henüz kaydedilen karakter yok.</Text>
      </View>
    );
  }   

  return (
    <View style={styles.container}>
      <FlatList
        data={saved}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CharacterCard
            item={item}
            onPress={() => navigation.navigate("Detay", { character: item })}
          />
        )}
        contentContainerStyle={{ paddingTop: 12, paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#061F17" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#061F17" },
  empty: { color: "#95D5B2", fontSize: 16 },
});