import type { MoodProfile } from "@/lib/types/mood";

export type MoodThemeVars = {
  key: "midnight" | "ember" | "gold" | "blood" | "void" | "dawn";
  label: string;
  glow: string;
  accent: string;
  accent2: string;
  bg: string;
  fg: string;
  muted: string;
};

const themes: Record<MoodThemeVars["key"], MoodThemeVars> = {
  midnight: {
    key: "midnight",
    label: "Midnight Blue",
    glow: "rgba(59, 130, 246, 0.35)",
    accent: "#38bdf8",
    accent2: "#7c3aed",
    bg: "#030712",
    fg: "#f8fafc",
    muted: "rgba(148,163,184,0.85)",
  },
  ember: {
    key: "ember",
    label: "Ember",
    glow: "rgba(249, 115, 22, 0.4)",
    accent: "#fb923c",
    accent2: "#f43f5e",
    bg: "#0c0a09",
    fg: "#fff7ed",
    muted: "rgba(254, 215, 170, 0.85)",
  },
  gold: {
    key: "gold",
    label: "Cinematic Gold",
    glow: "rgba(234, 179, 8, 0.35)",
    accent: "#facc15",
    accent2: "#f59e0b",
    bg: "#090807",
    fg: "#fffbeb",
    muted: "rgba(254, 240, 138, 0.8)",
  },
  blood: {
    key: "blood",
    label: "Deep Red",
    glow: "rgba(220, 38, 38, 0.4)",
    accent: "#f87171",
    accent2: "#be123c",
    bg: "#0a0404",
    fg: "#fef2f2",
    muted: "rgba(252, 165, 165, 0.85)",
  },
  void: {
    key: "void",
    label: "Void",
    glow: "rgba(148, 163, 184, 0.25)",
    accent: "#e2e8f0",
    accent2: "#64748b",
    bg: "#020202",
    fg: "#f1f5f9",
    muted: "rgba(148,163,184,0.8)",
  },
  dawn: {
    key: "dawn",
    label: "Soft Dawn",
    glow: "rgba(244, 114, 182, 0.3)",
    accent: "#f472b6",
    accent2: "#a78bfa",
    bg: "#0b0612",
    fg: "#fdf4ff",
    muted: "rgba(244, 203, 255, 0.85)",
  },
};

export function profileToTheme(profile: MoodProfile | null): MoodThemeVars {
  if (!profile) return themes.midnight;

  if (profile.heaviness === "destructive" || profile.feeling === "heartbroken") {
    return themes.blood;
  }
  if (profile.feeling === "hopeful" || profile.ending === "happy") {
    return themes.gold;
  }
  if (profile.feeling === "romantic" || profile.feeling === "nostalgic") {
    return themes.dawn;
  }
  if (profile.feeling === "anxious" || profile.feeling === "overloaded") {
    return themes.ember;
  }
  if (profile.escape === "full") {
    return themes.midnight;
  }
  if (profile.feeling === "numb" || profile.feeling === "empty") {
    return themes.void;
  }

  return themes.midnight;
}

export function applyThemeVars(theme: MoodThemeVars): Record<string, string> {
  return {
    "--cm-glow": theme.glow,
    "--cm-accent": theme.accent,
    "--cm-accent-2": theme.accent2,
    "--cm-bg": theme.bg,
    "--cm-fg": theme.fg,
    "--cm-muted": theme.muted,
  };
}
