import { NextResponse } from "next/server";
import { z } from "zod";
import { moodProfileSchema } from "@/lib/types/mood";
import { buildDiscoverQueries, scoreCompatibility } from "@/lib/recommendation/engine";
import {
  buildPsychSummary,
  buildWhySentence,
  soundtrackVibe,
  vibeLine,
} from "@/lib/recommendation/explanations";
import { tmdbGet, getTmdbKey } from "@/lib/tmdb/server";
import type {
  TmdbDiscoverResponse,
  TmdbMovieDetail,
} from "@/lib/tmdb/types";
import type { RecommendedMovie } from "@/lib/types/mood";
import { getDemoRaw } from "@/data/demo-results";

const bodySchema = z.object({
  mood: moodProfileSchema,
});

async function fetchDetailsMap(ids: number[]): Promise<Map<number, TmdbMovieDetail>> {
  const map = new Map<number, TmdbMovieDetail>();
  const batch = ids.slice(0, 18);
  await Promise.all(
    batch.map(async (id) => {
      try {
        const d = await tmdbGet<TmdbMovieDetail>(`/movie/${id}`);
        map.set(id, d);
      } catch {
        // skip
      }
    }),
  );
  return map;
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }
  const profile = parsed.data.mood;
  const key = getTmdbKey();

  if (!key) {
    const list: RecommendedMovie[] = getDemoRaw().map((m) => {
      const genreNames = m.genres.map((g) => g.name);
      return {
        ...m,
        compatibility: scoreCompatibility(
          profile,
          m.genres.map((g) => g.id),
          m.runtime,
          m.vote_average,
        ),
        why: `${buildWhySentence(profile, m.title, genreNames)} Add TMDB_API_KEY for live discovery from your exact mood vector.`,
        vibeLine: vibeLine(profile),
        soundtrackVibe: soundtrackVibe(profile, genreNames),
      };
    });
    list.sort((a, b) => b.compatibility - a.compatibility);
    return NextResponse.json({
      psych: buildPsychSummary(profile),
      results: list,
      demo: true,
    });
  }

  const queries = buildDiscoverQueries(profile);
  const seen = new Set<number>();
  const pooled: { id: number; genre_ids: number[]; vote_average: number }[] = [];

  for (const q of queries) {
    try {
      const disc = await tmdbGet<TmdbDiscoverResponse>("/discover/movie", {
        ...q,
        include_adult: "false",
        include_video: "false",
        language: "en-US",
      });
      for (const r of disc.results) {
        if (!seen.has(r.id)) {
          seen.add(r.id);
          pooled.push({
            id: r.id,
            genre_ids: r.genre_ids,
            vote_average: r.vote_average,
          });
        }
      }
    } catch {
      // continue with other queries
    }
  }

  const topIds = pooled.slice(0, 22).map((p) => p.id);
  const detailMap = await fetchDetailsMap(topIds);

  const scored = pooled
    .map((p) => {
      const d = detailMap.get(p.id);
      if (!d) return null;
      const genreIds = d.genres?.length
        ? d.genres.map((g) => g.id)
        : p.genre_ids;
      const compat = scoreCompatibility(profile, genreIds, d.runtime, d.vote_average);
      return { d, compat, genreIds };
    })
    .filter(Boolean) as { d: TmdbMovieDetail; compat: number; genreIds: number[] }[];

  scored.sort((a, b) => b.compat - a.compat);

  const results: RecommendedMovie[] = scored.slice(0, 12).map(({ d, compat, genreIds }) => {
    const genreNames = d.genres?.map((g) => g.name) ?? [];
    return {
      id: d.id,
      title: d.title,
      overview: d.overview,
      poster_path: d.poster_path,
      backdrop_path: d.backdrop_path,
      release_date: d.release_date,
      vote_average: d.vote_average,
      runtime: d.runtime,
      genres: d.genres ?? [],
      compatibility: compat,
      why: buildWhySentence(profile, d.title, genreNames),
      vibeLine: vibeLine(profile),
      soundtrackVibe: soundtrackVibe(profile, genreNames),
    };
  });

  return NextResponse.json({
    psych: buildPsychSummary(profile),
    results,
    demo: false,
  });
}
