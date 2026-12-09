import React from "react";
import { SavedProvider } from "./src/context/SavedContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <SavedProvider>
      <AppNavigator />
    </SavedProvider>
  );
}    