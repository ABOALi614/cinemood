"use client";

import { useEffect } from "react";
import { useCineMoodStore } from "@/lib/store/cinemood-store";

/** After local midnight, optionally deepen the UI (“night session”). */
export function NightSessionSync() {
  const setNight = useCineMoodStore((s) => s.setNightSession);

  useEffect(() => {
    const hour = new Date().getHours();
    const isLate = hour >= 0 && hour < 5;
    setNight(isLate);
  }, [setNight]);

  return null;
}
