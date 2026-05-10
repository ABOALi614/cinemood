"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { useCineMoodStore } from "@/lib/store/cinemood-store";
import type { RecommendedMovie } from "@/lib/types/mood";
import { randomQuote } from "@/data/film-quotes";
import { MovieCardPremium } from "@/components/movies/movie-card-premium";

export function DiscoverClient() {
  const router = useRouter();
  const profile = useCineMoodStore((s) => s.profile);
  const setPsych = useCineMoodStore((s) => s.setPsychSummary);
  const setPlaylist = useCineMoodStore((s) => s.setPlaylistIds);

  const [loading, setLoading] = useState(true);
  const [psych, setPsychLocal] = useState<string | null>(null);
  const [demo, setDemo] = useState(false);
  const [results, setResults] = useState<RecommendedMovie[]>([]);
  const [quote] = useState(() => randomQuote());
  const [saveName, setSaveName] = useState("");
  const saveProfile = useCineMoodStore((s) => s.saveCurrentProfile);

  useEffect(() => {
    if (!profile) {
      router.replace("/mood");
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mood: profile }),
        });
        const data = await res.json();
        if (cancelled) return;
        setPsychLocal(data.psych ?? null);
        setPsych(data.psych ?? null);
        setResults(data.results ?? []);
        setDemo(Boolean(data.demo));
        setPlaylist((data.results ?? []).map((m: RecommendedMovie) => m.id));
      } catch {
        setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [profile, router, setPsych, setPlaylist]);

  if (!profile) return null;

  return (
    <SiteShell>
      {loading && (
        <div className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-black/90 px-6 text-center backdrop-blur-xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg"
          >
            <p className="text-xs uppercase tracking-[0.5em] text-zinc-500">Aligning projections</p>
            <p className="mt-6 font-[family-name:var(--font-display)] text-2xl text-zinc-100 md:text-3xl">
              “{quote.line}”
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.35em] text-zinc-600">— {quote.from}</p>
            <motion.div
              className="mx-auto mt-10 h-1 w-48 overflow-hidden rounded-full bg-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)]"
                animate={{ x: [-80, 80] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
              />
            </motion.div>
          </motion.div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">
              Your emotional session {demo && "· demo data"}
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
              Curated for{" "}
              <span className="text-gradient-gold">{profile.feeling.replace(/_/g, " ")}</span> energy
            </h1>
          </div>
          <Link
            href="/mood"
            className="text-sm text-[var(--cm-accent)] underline-offset-4 hover:underline"
          >
            Re-tune mood →
          </Link>
        </div>

        {results.length > 0 && (
          <div className="glass-panel mt-8 overflow-hidden rounded-3xl p-6">
            <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">
              Tonight&apos;s emotional playlist
            </p>
            <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
              {results.map((m, i) => (
                <Link
                  key={m.id}
                  href={`/movie/${m.id}`}
                  className="min-w-[140px] rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200 transition hover:border-[var(--cm-accent)]/50"
                >
                  <span className="text-[10px] text-zinc-500">{(i + 1).toString().padStart(2, "0")}</span>
                  <span className="mt-1 block font-medium leading-snug">{m.title}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {psych && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel mt-10 rounded-3xl p-8 md:p-10"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">Mood analysis</p>
            <p className="mt-4 text-lg leading-relaxed text-zinc-200 md:text-xl">{psych}</p>
          </motion.div>
        )}

        <div className="glass-panel mt-8 rounded-3xl p-6 md:flex md:items-center md:justify-between md:gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500">Save this night</p>
            <p className="mt-2 text-sm text-zinc-400">
              Stored locally in your browser — emotional profiles you can revisit.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 md:mt-0">
            <input
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder="Name this profile"
              className="min-w-[200px] rounded-full border border-white/10 bg-black/40 px-4 py-2 text-sm outline-none ring-[var(--cm-accent)] focus:ring-2"
            />
            <button
              type="button"
              onClick={() => {
                if (!saveName.trim()) return;
                saveProfile(saveName.trim());
                setSaveName("");
              }}
              className="rounded-full border border-white/15 px-5 py-2 text-xs uppercase tracking-[0.25em] text-zinc-200 hover:border-white/40"
            >
              Save
            </button>
            <Link
              href="/profiles"
              className="rounded-full bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.25em] text-zinc-100"
            >
              View saved
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((m, i) => (
            <MovieCardPremium key={m.id} movie={m} index={i} moodProfile={profile} />
          ))}
        </div>

        {!loading && results.length === 0 && (
          <div className="mt-20 rounded-3xl border border-white/10 bg-black/40 p-12 text-center text-zinc-400">
            No films returned — check TMDB_API_KEY or try again.
          </div>
        )}
      </div>
    </SiteShell>
  );
}
