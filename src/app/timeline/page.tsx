"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SiteShell } from "@/components/layout/site-shell";
import { useCineMoodStore } from "@/lib/store/cinemood-store";

export default function TimelinePage() {
  const history = useCineMoodStore((s) => s.history);
  const clear = useCineMoodStore((s) => s.clearHistory);

  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">Memory lane</p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
              Watch history
            </h1>
            <p className="mt-4 max-w-xl text-sm text-[var(--cm-muted)]">
              A cinematic timeline of nights you named — stored locally, no studio middlemen.
            </p>
          </div>
          <button
            type="button"
            onClick={() => clear()}
            className="self-start rounded-full border border-white/15 px-5 py-2 text-xs uppercase tracking-[0.3em] text-zinc-400 hover:border-white/35"
          >
            Clear
          </button>
        </div>

        <div className="relative mt-16 space-y-12 border-l border-white/10 pl-8 md:pl-12">
          <div className="absolute left-0 top-0 h-3 w-3 -translate-x-[5px] rounded-full bg-gradient-to-br from-[var(--cm-accent)] to-[var(--cm-accent-2)] shadow-[0_0_30px_var(--cm-glow)]" />
          {history.length === 0 && (
            <p className="text-zinc-500">Nothing logged yet — bookmark a film from your picks.</p>
          )}
          {history.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-panel relative rounded-3xl p-6 md:flex md:gap-8"
            >
              <div className="relative h-40 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/10">
                {h.posterPath ? (
                  <Image
                    src={`https://image.tmdb.org/t/p/w342${h.posterPath}`}
                    alt=""
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="h-full bg-zinc-900" />
                )}
              </div>
              <div className="mt-6 flex-1 md:mt-0">
                <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">
                  {new Date(h.watchedAt).toLocaleString()}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl">{h.title}</h2>
                <p className="mt-3 text-sm text-zinc-400">
                  Logged during a{" "}
                  <span className="text-[var(--cm-accent)]">{h.mood.feeling}</span> session ·{" "}
                  {h.mood.pacing} pacing · {h.mood.heaviness} emotional load
                </p>
                <Link
                  href={`/movie/${h.movieId}`}
                  className="mt-5 inline-block text-sm text-[var(--cm-accent)] underline-offset-4 hover:underline"
                >
                  Reopen film →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
