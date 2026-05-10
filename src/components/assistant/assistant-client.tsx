"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { useCineMoodStore } from "@/lib/store/cinemood-store";

const prompts = [
  "I want something that hurts but heals before the credits.",
  "I only have ninety minutes of soul left.",
  "Make me feel like I’m not the only one losing the week.",
];

export function AssistantClient() {
  const profile = useCineMoodStore((s) => s.profile);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<{ role: "you" | "cine"; text: string }[]>([]);

  function reply(user: string): string {
    const moodHint = profile
      ? `Your saved mood leans ${profile.feeling} with ${profile.pacing} pacing — `
      : "";
    return `${moodHint}I’d route you toward atmospheric stories where silence carries subplot. Try asking for something more specific — era, director energy, or “films like a late Sunday.” You said: “${user}”`;
  }

  function send() {
    const t = input.trim();
    if (!t) return;
    setLines((l) => [...l, { role: "you", text: t }, { role: "cine", text: reply(t) }]);
    setInput("");
  }

  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">Typing assistant</p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl">CineMood concierge</h1>
          </div>
          <Link href="/mood" className="text-xs uppercase tracking-[0.3em] text-[var(--cm-accent)]">
            Set mood
          </Link>
        </div>
        <p className="mt-4 text-sm text-zinc-400">
          A lightweight, local-first assistant — swap the stub with your LLM endpoint when you are ready.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          {prompts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setInput(p)}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300 hover:border-white/30"
            >
              {p}
            </button>
          ))}
        </div>

        <div className="glass-panel mt-8 flex h-[420px] flex-col rounded-3xl">
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            <AnimatePresence>
              {lines.length === 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm text-zinc-500"
                >
                  Tell me how tonight tastes — I’ll answer in emotional topology, not genre buckets.
                </motion.p>
              )}
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    line.role === "you"
                      ? "ml-auto bg-white/10 text-zinc-100"
                      : "mr-auto border border-white/10 bg-black/40 text-zinc-300"
                  }`}
                >
                  {line.text}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="border-t border-white/10 p-4">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                className="flex-1 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none ring-[var(--cm-accent)] focus:ring-2"
                placeholder="Type a feeling, not a title…"
              />
              <button
                type="button"
                onClick={send}
                className="rounded-2xl bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)] px-5 text-xs font-semibold uppercase tracking-[0.25em] text-black"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
