"use client";

import { useEffect } from "react";
import { useCineMoodStore } from "@/lib/store/cinemood-store";
import { applyThemeVars, profileToTheme } from "@/lib/mood-themes";

export function MoodThemeRoot() {
  const profile = useCineMoodStore((s) => s.profile);
  const nightSession = useCineMoodStore((s) => s.nightSession);

  useEffect(() => {
    const t = profileToTheme(profile);
    const vars = applyThemeVars(t);
    const root = document.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
    if (nightSession) {
      root.style.setProperty("--cm-bg", "#010104");
      root.style.setProperty("--cm-glow", "rgba(99, 102, 241, 0.22)");
    }
  }, [profile, nightSession]);

  return null;
}
