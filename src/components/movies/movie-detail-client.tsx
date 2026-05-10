"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SiteShell } from "@/components/layout/site-shell";
import { useCineMoodStore } from "@/lib/store/cinemood-store";
import {
  profileToTheme,
  applyThemeVars,
} from "@/lib/mood-themes";
import type { MoodProfile } from "@/lib/types/mood";

type Detail = {
  id: number;
  title: string;
  overview: string;
  tagline?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  runtime: number | null;
  genres: { id: number; name: string }[];
  release_date: string;
  vote_average: number;
};

type CastMember = { id: number; name: string; character: string; profile_path: string | null };

export function MovieDetailClient({ id }: { id: number }) {
  const profile = useCineMoodStore((s) => s.profile);
  const psych = useCineMoodStore((s) => s.psychSummary);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [cast, setCast] = useState<CastMember[]>([]);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [similar, setSimilar] = useState<Detail[]>([]);
  const [providers, setProviders] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [dRes, cRes, vRes, sRes, wRes] = await Promise.all([
          fetch(`/api/tmdb/movie/${id}`),
          fetch(`/api/tmdb/movie/${id}/credits`),
          fetch(`/api/tmdb/movie/${id}/videos`),
          fetch(`/api/tmdb/movie/${id}/similar`),
          fetch(`/api/tmdb/movie/${id}/watch/providers`),
        ]);
        if (!dRes.ok) throw new Error("Film not found");
        const d = await dRes.json();
        const c = await cRes.json();
        const v = await vRes.json();
        const s = await sRes.json();
        const w = await wRes.json();
        if (cancelled) return;
        setDetail(d);
        setCast((c.cast ?? []).slice(0, 12));
        const trailer = (v.results ?? []).find(
          (x: { type: string; site: string }) =>
            x.type === "Trailer" && x.site === "YouTube",
        );
        setTrailerKey(trailer?.key ?? null);
        setSimilar((s.results ?? []).slice(0, 8));
        const us = w.results?.US;
        const names = [
          ...(us?.flatrate?.map((x: { provider_name: string }) => x.provider_name) ?? []),
          ...(us?.rent?.map((x: { provider_name: string }) => x.provider_name) ?? []),
        ];
        setProviders(Array.from(new Set(names)).slice(0, 6));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const theme = useMemo(() => applyThemeVars(profileToTheme(profile)), [profile]);

  const effectiveProfile: MoodProfile =
    profile ?? {
      feeling: "hopeful",
      focus: "medium",
      ending: "open",
      escape: "maybe",
      pacing: "balanced",
      heaviness: "medium",
    };

  const aiBlurb = useMemo(() => {
    if (!detail) return null;
    return buildDetailWhy(effectiveProfile, detail.title, detail.genres.map((g) => g.name));
  }, [detail, effectiveProfile]);

  if (error) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-3xl px-4 py-32 text-center text-zinc-400">
          {error}.{" "}
          <Link href="/discover" className="text-[var(--cm-accent)] underline">
            Return to picks
          </Link>
        </div>
      </SiteShell>
    );
  }

  if (!detail) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-3xl px-4 py-32 text-center text-zinc-500">
          Pulling reels from the vault…
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <div style={theme as React.CSSProperties} className="pb-24">
        <section className="relative isolate min-h-[72dvh] overflow-hidden">
          {detail.backdrop_path && (
            <Image
              src={`https://image.tmdb.org/t/p/w1280${detail.backdrop_path}`}
              alt=""
              fill
              priority
              className="object-cover opacity-55"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-[var(--cm-bg)]/85 to-[var(--cm-bg)]" />
          <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pt-10 md:flex-row md:items-end md:px-8 md:pb-16">
            <div className="relative mx-auto w-48 shrink-0 overflow-hidden rounded-3xl border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.65)] md:mx-0 md:w-64">
              {detail.poster_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w500${detail.poster_path}`}
                  alt={detail.title}
                  width={500}
                  height={750}
                  className="h-auto w-full"
                />
              ) : (
                <div className="aspect-[2/3] bg-gradient-to-br from-zinc-800 to-black" />
              )}
            </div>
            <div className="flex-1 space-y-4 pb-4">
              <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">
                {detail.release_date?.slice(0, 4)} · {detail.runtime ? `${detail.runtime} min` : "Runtime N/A"}
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-5xl leading-[0.95] md:text-7xl">
                {detail.title}
              </h1>
              {detail.tagline && (
                <p className="max-w-2xl font-[family-name:var(--font-display)] text-xl text-zinc-300 italic">
                  {detail.tagline}
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {detail.genres.map((g) => (
                  <span
                    key={g.id}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-zinc-300"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
              <p className="max-w-3xl text-lg leading-relaxed text-zinc-300">{detail.overview}</p>
              <div className="flex flex-wrap gap-4 text-sm text-zinc-400">
                <span>Community pulse · {detail.vote_average.toFixed(1)} / 10</span>
                {providers.length > 0 && <span>Streaming · {providers.join(", ")}</span>}
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-16 px-4 md:px-8">
          {trailerKey && (
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel overflow-hidden rounded-[2rem]"
            >
              <div className="aspect-video w-full bg-black">
                <iframe
                  title="Trailer"
                  src={`https://www.youtube.com/embed/${trailerKey}?rel=0&modestbranding=1`}
                  className="h-full w-full"
                  allowFullScreen
                />
              </div>
            </motion.section>
          )}

          {(psych || aiBlurb) && (
            <section className="grid gap-8 md:grid-cols-2">
              {psych && (
                <div className="glass-panel rounded-3xl p-8">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">Session analysis</p>
                  <p className="mt-4 text-lg leading-relaxed text-zinc-100">{psych}</p>
                </div>
              )}
              {aiBlurb && (
                <div className="glass-panel rounded-3xl p-8">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">
                    Why {detail.title} fits tonight
                  </p>
                  <p className="mt-4 text-lg leading-relaxed text-zinc-200">{aiBlurb}</p>
                </div>
              )}
            </section>
          )}

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-3xl">Faces in the frame</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {cast.map((c) => (
                <div key={c.id} className="space-y-2">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
                    {c.profile_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w185${c.profile_path}`}
                        alt={c.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-zinc-600">
                        No photo
                      </div>
                    )}
                  </div>
                  <p className="text-sm font-medium leading-tight">{c.name}</p>
                  <p className="text-xs text-zinc-500">{c.character}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-3xl">Similar emotional gravity</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((m) => (
                <Link
                  key={m.id}
                  href={`/movie/${m.id}`}
                  className="glass-panel group overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-video">
                    {m.backdrop_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w780${m.backdrop_path}`}
                        alt=""
                        fill
                        className="object-cover opacity-80 transition group-hover:opacity-100"
                      />
                    ) : (
                      <div className="h-full bg-zinc-900" />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-medium">{m.title}</p>
                    <p className="mt-1 text-xs text-zinc-500">{m.vote_average.toFixed(1)} · mood-adjacent</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/discover"
              className="rounded-full border border-white/15 px-6 py-3 text-xs uppercase tracking-[0.3em] text-zinc-200"
            >
              Back to your lineup
            </Link>
            <Link
              href="/assistant"
              className="rounded-full bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-black"
            >
              Ask the assistant
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

function buildDetailWhy(
  profile: MoodProfile,
  title: string,
  genres: string[],
): string {
  const g = genres.slice(0, 2).join(" & ");
  return `${title} carries ${g} textures that resonate when you’re feeling ${profile.feeling}. Your pacing preference (${profile.pacing}) meets this film’s editorial rhythm, and the ending you’re willing to face (${profile.ending}) maps to how its final act lands psychologically — not as a twist, but as an emotional invoice.`;
}
