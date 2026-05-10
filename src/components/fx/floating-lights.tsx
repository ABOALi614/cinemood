"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

export function FloatingLights() {
  const blobs = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: 120 + Math.random() * 220,
        d: 18 + Math.random() * 24,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {blobs.map((b) => (
        <motion.div
          key={b.id}
          className="absolute rounded-full blur-3xl opacity-[0.12]"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.s,
            height: b.s,
            background: `radial-gradient(circle at 30% 30%, var(--cm-accent), transparent 55%)`,
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            opacity: [0.08, 0.18, 0.1, 0.14],
          }}
          transition={{
            duration: b.d,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
