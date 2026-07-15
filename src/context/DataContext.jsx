import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { seedSongs, generateSeedSessions } from "../data/seed";

const DataContext = createContext(null);

const SONGS_KEY = "lowend:songs";
const SESSIONS_KEY = "lowend:sessions";

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function DataProvider({ children }) {
  const [songs, setSongs] = useState(() => loadFromStorage(SONGS_KEY, seedSongs));
  const [sessions, setSessions] = useState(() =>
    loadFromStorage(SESSIONS_KEY, null) ?? generateSeedSessions()
  );

  useEffect(() => {
    localStorage.setItem(SONGS_KEY, JSON.stringify(songs));
  }, [songs]);

  useEffect(() => {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  }, [sessions]);

  const addSong = useCallback((song) => {
    setSongs((prev) => [...prev, { id: `s-${Date.now()}`, status: "learning", ...song }]);
  }, []);

  const updateSongStatus = useCallback((id, status) => {
    setSongs((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  }, []);

  const removeSong = useCallback((id) => {
    setSongs((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const addSession = useCallback((session) => {
    setSessions((prev) => [
      { id: `session-${Date.now()}`, ...session },
      ...prev,
    ]);
  }, []);

  const stats = useMemo(() => {
    const totalMinutes = sessions.reduce((sum, s) => sum + s.durationMinutes, 0);
    const dates = new Set(sessions.map((s) => s.date));

    // Current streak: consecutive days up to today with at least one session
    let streak = 0;
    const cursor = new Date();
    for (;;) {
      const key = cursor.toISOString().slice(0, 10);
      if (dates.has(key)) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        // Allow "today" to be empty without breaking the streak
        if (streak === 0 && key === new Date().toISOString().slice(0, 10)) {
          cursor.setDate(cursor.getDate() - 1);
          continue;
        }
        break;
      }
    }

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekMinutes = sessions
      .filter((s) => new Date(s.date) >= weekAgo)
      .reduce((sum, s) => sum + s.durationMinutes, 0);

    return {
      totalMinutes,
      totalHours: Math.round((totalMinutes / 60) * 10) / 10,
      streak,
      weekMinutes,
      sessionCount: sessions.length,
      practicedDays: dates.size,
    };
  }, [sessions]);

  const value = {
    songs,
    sessions,
    stats,
    addSong,
    updateSongStatus,
    removeSong,
    addSession,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
