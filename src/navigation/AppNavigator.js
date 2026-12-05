import React from "react";
import { Text, StyleSheet, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import ListScreen from "../screens/ListScreen";
import SavedScreen from "../screens/SavedScreen";
import DetailScreen from "../screens/DetailScreen";
import { useSaved } from "../context/SavedContext";
 
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// شارة العدد (Ek kural 10 – Sekme rozeti)
function Badge({ count }) {
  if (!count || count <= 0) return null;
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{count}</Text>
    </View>
  );
}

function Tabs() {
  const { savedCount } = useSaved();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#0B3D2E" },
        headerTitleStyle: { color: "#F1FAEE" },
        tabBarStyle: { backgroundColor: "#0B3D2E", borderTopColor: "#1B4332" },
        tabBarActiveTintColor: "#95D5B2",
        tabBarInactiveTintColor: "#6b8f7d",
        tabBarLabelStyle: { fontSize: 10 },
      }}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{ tabBarLabel: "Liste" }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          tabBarLabel: "Kaydedilenler",
          tabBarBadge: savedCount > 0 ? savedCount : undefined, // ← الشارة الرسمية
          tabBarBadgeStyle: { backgroundColor: "#B00020", color: "#fff" },
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#0B3D2E" },
          headerTitleStyle: { color: "#F1FAEE" },
          contentStyle: { backgroundColor: "#061F17" },
        }}
      >
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Detay" component={DetailScreen} options={{ title: "Detay" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: "#B00020",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 11, fontWeight: "700" },
});