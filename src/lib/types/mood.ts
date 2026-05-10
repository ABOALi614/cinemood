import { z } from "zod";

export const moodFeelingSchema = z.enum([
  "exhausted",
  "lonely",
  "inspired",
  "numb",
  "romantic",
  "anxious",
  "nostalgic",
  "overloaded",
  "ambitious",
  "empty",
  "hopeful",
  "heartbroken",
]);

export const focusSchema = z.enum(["low", "medium", "high"]);

export const endingSchema = z.enum([
  "happy",
  "realistic",
  "devastating",
  "open",
]);

export const escapeSchema = z.enum(["full", "maybe", "no"]);

export const pacingSchema = z.enum(["slow", "balanced", "intense"]);

export const heavinessSchema = z.enum(["light", "medium", "destructive"]);

export const moodProfileSchema = z.object({
  feeling: moodFeelingSchema,
  focus: focusSchema,
  ending: endingSchema,
  escape: escapeSchema,
  pacing: pacingSchema,
  heaviness: heavinessSchema,
});

export type MoodFeeling = z.infer<typeof moodFeelingSchema>;
export type FocusLevel = z.infer<typeof focusSchema>;
export type EndingPref = z.infer<typeof endingSchema>;
export type EscapePref = z.infer<typeof escapeSchema>;
export type PacingPref = z.infer<typeof pacingSchema>;
export type HeavinessPref = z.infer<typeof heavinessSchema>;
export type MoodProfile = z.infer<typeof moodProfileSchema>;

export type SavedEmotionalProfile = {
  id: string;
  name: string;
  mood: MoodProfile;
  createdAt: number;
};

export type WatchHistoryEntry = {
  id: string;
  movieId: number;
  title: string;
  posterPath: string | null;
  backdropPath: string | null;
  mood: MoodProfile;
  watchedAt: number;
};

export type RecommendedMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  runtime: number | null;
  genres: { id: number; name: string }[];
  compatibility: number;
  why: string;
  vibeLine: string;
  soundtrackVibe: string;
};
