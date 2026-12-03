import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "savedCharacters";

export async function loadSaved() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.log("loadSaved error", e);
    return [];
  }
}

export async function persistSaved(list) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    console.log("persistSaved error", e);
  }
}