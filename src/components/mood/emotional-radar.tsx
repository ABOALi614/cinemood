"use client";

import type { MoodProfile } from "@/lib/types/mood";

const AXES = [
  { key: "warmth", label: "Warmth" },
  { key: "tension", label: "Tension" },
  { key: "dream", label: "Escape" },
  { key: "weight", label: "Weight" },
  { key: "pace", label: "Pace" },
] as const;

function scoresFor(profile: MoodProfile | null): Record<(typeof AXES)[number]["key"], number> {
  if (!profile) {
    return { warmth: 0.35, tension: 0.35, dream: 0.35, weight: 0.35, pace: 0.35 };
  }
  const warmth =
    profile.feeling === "romantic" || profile.feeling === "hopeful"
      ? 0.92
      : profile.feeling === "heartbroken" || profile.feeling === "lonely"
        ? 0.55
        : 0.62;
  const tension =
    profile.feeling === "anxious" || profile.pacing === "intense"
      ? 0.9
      : profile.heaviness === "destructive"
        ? 0.82
        : 0.45;
  const dream =
    profile.escape === "full" ? 0.95 : profile.escape === "maybe" ? 0.62 : 0.28;
  const weight =
    profile.heaviness === "destructive"
      ? 0.95
      : profile.heaviness === "medium"
        ? 0.62
        : 0.32;
  const pace =
    profile.pacing === "intense" ? 0.92 : profile.pacing === "slow" ? 0.22 : 0.55;

  return { warmth, tension, dream, weight, pace };
}

export function EmotionalRadar({ profile }: { profile: MoodProfile | null }) {
  const s = scoresFor(profile);
  const points = AXES.map((axis, i) => {
    const angle = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
    const r = 52 * s[axis.key];
    const x = 60 + r * Math.cos(angle);
    const y = 60 + r * Math.sin(angle);
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width="220" height="220" viewBox="0 0 120 120" className="text-[var(--cm-accent)]">
      <defs>
        <radialGradient id="radarFill" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--cm-accent)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--cm-accent-2)" stopOpacity="0.05" />
        </radialGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((t) => (
        <polygon
          key={t}
          fill="none"
          stroke="rgba(148,163,184,0.2)"
          strokeWidth="0.4"
          points={AXES.map((_, i) => {
            const angle = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
            const r = 52 * t;
            const x = 60 + r * Math.cos(angle);
            const y = 60 + r * Math.sin(angle);
            return `${x},${y}`;
          }).join(" ")}
        />
      ))}
      <polygon fill="url(#radarFill)" stroke="currentColor" strokeWidth="0.8" points={points} />
      {AXES.map((axis, i) => {
        const angle = (Math.PI * 2 * i) / AXES.length - Math.PI / 2;
        const x = 60 + 56 * Math.cos(angle);
        const y = 60 + 56 * Math.sin(angle);
        return (
          <text
            key={axis.key}
            x={x}
            y={y}
            fill="rgba(148,163,184,0.85)"
            fontSize="4"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {axis.label}
          </text>
        );
      })}
    </svg>
  );
}
