# BSM447 Dönem Ödevi — G201210562

> React Native + Expo ile geliştirilmiş, Harry Potter evreninden **Slytherin** karakterlerini listeleyen, detaylarını gösteren ve kalıcı olarak kaydeden mobil uygulama.

--- 

## 📌 Öğrenci Bilgileri

| Alan | Değer |
|---|---|
| **Öğrenci No** | G201210562 |
| **Konu** | K25 — Büyücülük Okulu (Harry Potter Characters) |
| **Varyant** | b — Slytherin |
| **Ek Kural** | 10 — Sekme rozeti |
| **API** | https://hp-api.onrender.com/api/characters/house/slytherin |
| **Teslim Tarihi** | 15 Aralık 2026, 23:59 (OBİS) |
| **Sunum Tarihi** | 24 Aralık 2026 |

---

## 📱 Ekranlar

### 1. Liste
- Veriler `fetch` + `useEffect` ile API'den çekilir (JSON projeye gömülmemiştir).
- `FlatList` ile listelenir; her satırın anahtarı `id` üzerinden `keyExtractor` ile verilir.
- `TextInput` ile arama yapılır; **büyük/küçük harfe duyarsızdır** (`toLowerCase()`).
- Her karakter kartında: **name**, **image**, **house** gösterilir.
- Görsel yoksa **Avatar** olarak karakter adının **ilk harfi** gösterilir.

![liste Ekranı](/liste.png)



### 2. Detay
- Seçilen karakter `route.params.character` ile taşınır (global değişken yoktur).
- Gösterilen alanlar:
  - **actor** — Aktör
  - **species** — Tür
  - **dateOfBirth** — Doğum tarihi
  - **patronus** — Patronus
  - **wand** — Asa (`wood, core, length inç` **tek satırda**)
- `Kaydet` / `Kaydedilenlerden çıkar` düğmesi burada bulunur.
- Boş / `null` alanlar **gösterilmez**.

![detay Ekranı](/detay.png)
### 3. Kaydedilenler
- `AsyncStorage` ile kalıcı olarak saklanır.
- Uygulama kapatılıp açıldığında kayıtlar korunur.
- Kayıt, detay ekranından çıkarılabilir.
- **Sekme rozeti** (`Ek kural 10`) `Kaydedilenler` sekmesinde kayıt sayısını gösterir; ekleme/çıkarmada anında güncellenir.

![kaydedilenler Ekranı](/kaydedilenler.png)


### 🧭 Navigasyon
- **Bottom Tab Navigator** → `Liste` ve `Kaydedilenler` sekmeleri.
- **Stack Navigator** → `Detay` ekranı sekmelerin üzerinde açılır.
- Kitaplıklar: `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`.

---

## 💾 Kalıcı Veri Yöntemi

- **Kitaplık:** `@react-native-async-storage/async-storage`
- **Anahtar:** `savedCharacters`
- **Yükleme:** `SavedContext` mount olduğunda `AsyncStorage.getItem("savedCharacters")` ile okunur, `JSON.parse` edilir.
- **Kaydetme:** Her değişimde (`addSaved` / `removeSaved`) `AsyncStorage.setItem("savedCharacters", JSON.stringify(saved))` çağrılır.
- **Veri yapısı:** Karakter nesneleri dizisi — her öğe `id` alanıyla tekil tutulur; aynı `id` ikinci kez eklenmez.

```javascript
// src/storage/savedCharacters.js
import AsyncStorage from "@react-native-async-storage/async-storage";
const KEY = "savedCharacters";

export async function loadSaved() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function persistSaved(list) {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}
