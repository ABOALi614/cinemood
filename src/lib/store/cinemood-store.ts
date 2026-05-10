"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { MoodProfile, SavedEmotionalProfile, WatchHistoryEntry } from "@/lib/types/mood";
import { nanoid } from "nanoid";

type ThemeKey =
  | "midnight"
  | "ember"
  | "gold"
  | "blood"
  | "void"
  | "dawn";

export type CineMoodState = {
  profile: MoodProfile | null;
  psychSummary: string | null;
  nightSession: boolean;
  ambientOn: boolean;
  theme: ThemeKey;
  profiles: SavedEmotionalProfile[];
  history: WatchHistoryEntry[];
  playlistIds: number[];
  setProfile: (p: MoodProfile | null) => void;
  setPsychSummary: (s: string | null) => void;
  setNightSession: (v: boolean) => void;
  setAmbientOn: (v: boolean) => void;
  setTheme: (t: ThemeKey) => void;
  setPlaylistIds: (ids: number[]) => void;
  saveCurrentProfile: (name: string) => void;
  removeProfile: (id: string) => void;
  addHistory: (entry: Omit<WatchHistoryEntry, "id" | "watchedAt">) => void;
  clearHistory: () => void;
};

export const useCineMoodStore = create<CineMoodState>()(
  persist(
    (set, get) => ({
      profile: null,
      psychSummary: null,
      nightSession: false,
      ambientOn: false,
      theme: "midnight",
      profiles: [],
      history: [],
      playlistIds: [],
      setProfile: (profile) => set({ profile }),
      setPsychSummary: (psychSummary) => set({ psychSummary }),
      setNightSession: (nightSession) => set({ nightSession }),
      setAmbientOn: (ambientOn) => set({ ambientOn }),
      setTheme: (theme) => set({ theme }),
      setPlaylistIds: (playlistIds) => set({ playlistIds }),
      saveCurrentProfile: (name) => {
        const mood = get().profile;
        if (!mood) return;
        const item: SavedEmotionalProfile = {
          id: nanoid(),
          name,
          mood,
          createdAt: Date.now(),
        };
        set((s) => ({ profiles: [item, ...s.profiles].slice(0, 12) }));
      },
      removeProfile: (id) =>
        set((s) => ({ profiles: s.profiles.filter((p) => p.id !== id) })),
      addHistory: (entry) => {
        const full: WatchHistoryEntry = {
          ...entry,
          id: nanoid(),
          watchedAt: Date.now(),
        };
        set((s) => ({
          history: [full, ...s.history].slice(0, 60),
        }));
      },
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: "cinemood-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        profiles: s.profiles,
        history: s.history,
        nightSession: s.nightSession,
        ambientOn: s.ambientOn,
      }),
    },
  ),
);
