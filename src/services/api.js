const API_URL = "https://hp-api.onrender.com/api/characters/house/slytherin";

export async function getCharacters() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Veriler alınamadı");
  }
  return await response.json();
}  