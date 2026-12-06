import React, { createContext, useContext, useEffect, useState } from "react";
import { loadSaved, persistSaved } from "../storage/savedCharacters";

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const data = await loadSaved();
      setSaved(data);
      setReady(true);
    })();
  }, []);
  
  useEffect(() => {
    if (ready) persistSaved(saved);
  }, [saved, ready]);

  const isSaved = (id) => saved.some((c) => c.id === id);
  const addSaved = (c) =>
    setSaved((prev) => (prev.some((x) => x.id === c.id) ? prev : [...prev, c]));
  const removeSaved = (id) => setSaved((prev) => prev.filter((c) => c.id !== id));
  const toggleSaved = (c) => (isSaved(c.id) ? removeSaved(c.id) : addSaved(c));

  return (
    <SavedContext.Provider
      value={{ saved, savedCount: saved.length, isSaved, addSaved, removeSaved, toggleSaved, ready }}
    >
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error("useSaved must be inside SavedProvider");
  return ctx;
}