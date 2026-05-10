"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function CinematicIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("cm-intro-v1") === "1") return;
    sessionStorage.setItem("cm-intro-v1", "1");
    setShow(true);
    const t = setTimeout(() => setShow(false), 3200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-[0.55em] text-zinc-500">CineMood presents</p>
            <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl text-zinc-100 md:text-6xl">
              The internet
              <span className="block bg-gradient-to-r from-amber-200 via-rose-200 to-sky-200 bg-clip-text text-transparent">
                understands tonight.
              </span>
            </h1>
          </motion.div>
          <motion.div
            className="mt-14 h-px w-40 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
