"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { MoodProfile, RecommendedMovie } from "@/lib/types/mood";
import { useCineMoodStore } from "@/lib/store/cinemood-store";

export function MovieCardPremium({
  movie,
  index,
  moodProfile,
}: {
  movie: RecommendedMovie;
  index: number;
  moodProfile: MoodProfile;
}) {
  const [hover, setHover] = useState(false);
  const addHistory = useCineMoodStore((s) => s.addHistory);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const }}
      className="glass-panel group relative overflow-hidden rounded-3xl"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hover ? 1.06 : 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {movie.poster_path ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 33vw"
              priority={index < 3}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-950 to-black" />
          )}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-90" />
        <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-zinc-200 backdrop-blur-md">
          {movie.compatibility}% match
        </div>
        <motion.div
          className="absolute inset-x-0 bottom-0 space-y-3 p-5"
          initial={false}
          animate={{ y: hover ? 0 : 8, opacity: hover ? 1 : 0.88 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-[var(--cm-accent)]">
            Why this film
          </p>
          <p className="text-sm leading-relaxed text-zinc-200 line-clamp-4">{movie.why}</p>
        </motion.div>
      </div>
      <div className="space-y-4 p-6">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl leading-tight">{movie.title}</h3>
          <p className="mt-2 text-xs uppercase tracking-[0.28em] text-zinc-500">{movie.vibeLine}</p>
        </div>
        <p className="text-sm text-[var(--cm-muted)] line-clamp-3">{movie.overview}</p>
        <div className="rounded-2xl border border-white/5 bg-black/40 p-4 text-xs leading-relaxed text-zinc-400">
          <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">Soundtrack vibe · </span>
          {movie.soundtrackVibe}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/movie/${movie.id}`}
            className="inline-flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-black"
          >
            Open cinematic view
          </Link>
          <button
            type="button"
            className="rounded-full border border-white/15 px-4 py-2.5 text-xs uppercase tracking-[0.25em] text-zinc-200 hover:border-white/40"
            onClick={() =>
              addHistory({
                movieId: movie.id,
                title: movie.title,
                posterPath: movie.poster_path,
                backdropPath: movie.backdrop_path,
                mood: moodProfile,
              })
            }
          >
            Log to timeline
          </button>
        </div>
      </div>
    </motion.article>
  );
}
