import type { MoodProfile } from "@/lib/types/mood";
import { G } from "./genre-ids";

export type DiscoverParams = {
  with_genres?: string;
  without_genres?: string;
  "vote_average.gte"?: number;
  "vote_count.gte"?: number;
  sort_by?: string;
  "with_runtime.lte"?: number;
  "with_runtime.gte"?: number;
  page?: number;
};

const feelingGenreBias: Record<MoodProfile["feeling"], number[]> = {
  exhausted: [G.drama, G.romance, G.family],
  lonely: [G.drama, G.romance, G.mystery],
  inspired: [G.drama, G.history, G.music],
  numb: [G.scifi, G.drama, G.thriller],
  romantic: [G.romance, G.drama, G.music],
  anxious: [G.thriller, G.horror, G.mystery],
  nostalgic: [G.drama, G.romance, G.history],
  overloaded: [G.drama, G.comedy, G.documentary],
  ambitious: [G.drama, G.crime, G.thriller],
  empty: [G.drama, G.romance],
  hopeful: [G.drama, G.comedy, G.family],
  heartbroken: [G.drama, G.romance, G.music],
};

function endingGenreDelta(ending: MoodProfile["ending"]): { add: number[]; ban: number[] } {
  switch (ending) {
    case "happy":
      return { add: [G.comedy, G.romance, G.family], ban: [G.horror] };
    case "realistic":
      return { add: [G.drama, G.crime], ban: [] };
    case "devastating":
      return { add: [G.drama, G.war, G.horror], ban: [G.comedy, G.family] };
    case "open":
      return { add: [G.mystery, G.scifi, G.thriller], ban: [] };
    default:
      return { add: [], ban: [] };
  }
}

function escapeGenreDelta(escape: MoodProfile["escape"]): { add: number[]; ban: number[] } {
  switch (escape) {
    case "full":
      return { add: [G.fantasy, G.adventure, G.scifi], ban: [G.documentary] };
    case "maybe":
      return { add: [G.thriller, G.drama], ban: [] };
    case "no":
      return { add: [G.drama, G.crime, G.documentary], ban: [G.animation] };
    default:
      return { add: [], ban: [] };
  }
}

function heavinessGenreDelta(h: MoodProfile["heaviness"]): { add: number[]; ban: number[] } {
  switch (h) {
    case "light":
      return { add: [G.comedy, G.family, G.romance], ban: [G.war, G.horror] };
    case "medium":
      return { add: [G.drama, G.thriller], ban: [] };
    case "destructive":
      return { add: [G.drama, G.horror, G.war], ban: [G.family, G.comedy] };
    default:
      return { add: [], ban: [] };
  }
}

function pacingRuntime(profile: MoodProfile): { lte?: number; gte?: number } {
  if (profile.focus === "low") {
    return { lte: profile.pacing === "slow" ? 130 : 115 };
  }
  if (profile.focus === "high") {
    return profile.pacing === "slow" ? { gte: 110 } : {};
  }
  return {};
}

function uniq(ids: number[]): number[] {
  return [...new Set(ids)].filter(Boolean);
}

export function buildDiscoverPlan(profile: MoodProfile): DiscoverParams {
  const base = feelingGenreBias[profile.feeling];
  const e1 = endingGenreDelta(profile.ending);
  const e2 = escapeGenreDelta(profile.escape);
  const e3 = heavinessGenreDelta(profile.heaviness);

  const combined = uniq([
    ...base,
    ...e1.add,
    ...e2.add,
    ...e3.add,
  ]);

  const banned = uniq([...e1.ban, ...e2.ban, ...e3.ban]).filter((id) => !combined.includes(id));

  const rt = pacingRuntime(profile);
  const params: DiscoverParams = {
    with_genres: combined.slice(0, 3).join(","),
    "vote_average.gte": 6.8,
    "vote_count.gte": 200,
    sort_by: "vote_average.desc",
    page: 1,
  };
  if (banned.length) params.without_genres = banned.slice(0, 3).join(",");
  if (rt.lte) params["with_runtime.lte"] = rt.lte;
  if (rt.gte) params["with_runtime.gte"] = rt.gte;

  return params;
}

export function buildDiscoverQueries(profile: MoodProfile): DiscoverParams[] {
  const main = buildDiscoverPlan(profile);

  const altGenres = feelingGenreBias[profile.feeling];
  const second: DiscoverParams = {
    ...main,
    with_genres: altGenres.slice(0, 2).concat(G.thriller).slice(0, 3).join(","),
    sort_by: "popularity.desc",
    page: 1,
  };

  const third: DiscoverParams = {
    with_genres: [G.drama, G.mystery, G.scifi].join(","),
    "vote_average.gte": 7.2,
    "vote_count.gte": 500,
    sort_by: "vote_average.desc",
    page: 2,
  };

  return [main as DiscoverParams, second, third];
}

export function scoreCompatibility(
  profile: MoodProfile,
  genreIds: number[],
  runtime: number | null,
  vote: number,
): number {
  const preferred = new Set(
    uniq([
      ...feelingGenreBias[profile.feeling],
      ...endingGenreDelta(profile.ending).add,
      ...escapeGenreDelta(profile.escape).add,
      ...heavinessGenreDelta(profile.heaviness).add,
    ]),
  );
  let gMatch = 0;
  for (const id of genreIds) {
    if (preferred.has(id)) gMatch += 1;
  }
  const genreScore = Math.min(40, gMatch * 12);

  const rt = runtime ?? 110;
  let runtimeScore = 15;
  if (profile.focus === "low" && rt <= 115) runtimeScore = 25;
  if (profile.focus === "high" && rt >= 120) runtimeScore = 25;
  if (profile.pacing === "intense" && rt < 95) runtimeScore += 5;

  const voteScore = Math.min(25, Math.max(0, (vote - 6) * 6));
  const base = 20;
  return Math.min(99, Math.round(base + genreScore * 0.6 + runtimeScore + voteScore));
}
