"use client";

import { useEffect, useRef } from "react";
import { useCineMoodStore } from "@/lib/store/cinemood-store";

/** Subtle generated pad — no external assets required */
export function AmbientDrone() {
  const enabled = useCineMoodStore((s) => s.ambientOn);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (!enabled) {
      oscRef.current?.stop();
      oscRef.current?.disconnect();
      ctxRef.current?.close();
      ctxRef.current = null;
      oscRef.current = null;
      gainRef.current = null;
      return;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    ctxRef.current = ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 92;
    gain.gain.value = 0.0001;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    oscRef.current = osc;
    gainRef.current = gain;
    const now = ctx.currentTime;
    gain.gain.exponentialRampToValueAtTime(0.018, now + 2.5);
    return () => {
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
      setTimeout(() => {
        osc.stop();
        ctx.close();
      }, 500);
    };
  }, [enabled]);

  return null;
}
