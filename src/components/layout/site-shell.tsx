"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCineMoodStore } from "@/lib/store/cinemood-store";
import { cn } from "@/lib/cn";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const ambientOn = useCineMoodStore((s) => s.ambientOn);
  const setAmbient = useCineMoodStore((s) => s.setAmbientOn);

  return (
    <div className="relative min-h-dvh bg-[var(--cm-bg)] text-[var(--cm-fg)]">
      <header className="fixed inset-x-0 top-0 z-[80] border-b border-white/5 bg-black/30 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <motion.span
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-semibold tracking-[0.2em] text-[var(--cm-accent)] shadow-[0_0_40px_var(--cm-glow)]"
              whileHover={{ scale: 1.03 }}
            >
              CM
            </motion.span>
            <div className="flex flex-col leading-none">
              <span className="font-[family-name:var(--font-display)] text-lg tracking-wide">
                CineMood
              </span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--cm-muted)]">
                cinema for your state of mind
              </span>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-[var(--cm-muted)] md:flex">
            <Link className="transition hover:text-[var(--cm-fg)]" href="/#how">
              Ritual
            </Link>
            <Link className="transition hover:text-[var(--cm-fg)]" href="/mood">
              Mood room
            </Link>
            <Link className="transition hover:text-[var(--cm-fg)]" href="/discover">
              Your picks
            </Link>
            <Link className="transition hover:text-[var(--cm-fg)]" href="/timeline">
              Timeline
            </Link>
            <Link className="transition hover:text-[var(--cm-fg)]" href="/assistant">
              Assistant
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAmbient(!ambientOn)}
              className={cn(
                "rounded-full border border-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.25em] transition",
                ambientOn
                  ? "bg-white/10 text-[var(--cm-accent)] shadow-[0_0_30px_var(--cm-glow)]"
                  : "text-[var(--cm-muted)] hover:border-white/25",
              )}
            >
              Ambient
            </button>
            <Link
              href="/mood"
              className="rounded-full bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-black shadow-[0_0_40px_var(--cm-glow)]"
            >
              Begin
            </Link>
          </div>
        </div>
      </header>
      <main className="relative z-10 flex-1 pt-24">{children}</main>
    </div>
  );
}
