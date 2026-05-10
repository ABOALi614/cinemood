import type { MoodProfile } from "@/lib/types/mood";

const feelingWords: Record<MoodProfile["feeling"], string[]> = {
  exhausted: ["restorative pacing", "emotional breathing room", "visual calm"],
  lonely: ["intimate framing", "characters who sit with silence", "noisy cities that still feel quiet"],
  inspired: ["ambition as texture", "creativity under pressure", "light as hope"],
  numb: ["hypnotic atmosphere", "sound design as emotion", "distance that invites projection"],
  romantic: ["tenderness in small gestures", "music as glue", "warm shadows"],
  anxious: ["controlled tension", "precision editing", "unresolved air"],
  nostalgic: ["time as a character", "faded color and memory", "gentle bittersweetness"],
  overloaded: ["clarity of focus", "one problem at a time", "grounding stakes"],
  ambitious: ["scale with intent", "discipline and hunger", "a finish line worth bleeding for"],
  empty: ["honest negative space", "quiet catharsis", "rebuilding meaning"],
  hopeful: ["light breaking through structure", "soft endings that still move", "faith without naivety"],
  heartbroken: ["grief with dignity", "love that changes shape", "beauty beside pain"],
};

const endingTone: Record<MoodProfile["ending"], string> = {
  happy: "You asked for uplift—so we leaned toward stories that land with warmth, not denial.",
  realistic: "You wanted truth over comfort—so endings stay messy, human, and unresolved where life is.",
  devastating: "You’re allowing a heavy landing—so we leaned into cathartic weight and aftermath.",
  open: "You want room to think—so we chose films that end in echo, not explanation.",
};

const escapeTone: Record<MoodProfile["escape"], string> = {
  full: "You need distance from the day—fantasy, spectacle, and immersive worlds earn their keep.",
  maybe: "You want escape with a tether—genre freedom with emotional realism underneath.",
  no: "You want the world as it is—stories grounded in consequence, texture, and truth.",
};

const pacingTone: Record<MoodProfile["pacing"], string> = {
  slow: "Slow cinema: longer shots, patience, atmosphere as plot.",
  balanced: "Balanced rhythm: momentum without panic, rests that matter.",
  intense: "High tempo: stakes stack, editing leans forward, adrenaline as language.",
};

const heavinessTone: Record<MoodProfile["heaviness"], string> = {
  light: "You asked for lighter emotional lift—humor and warmth lead the way.",
  medium: "Emotionally present but survivable—earnest without annihilation.",
  destructive: "You’re asking art to hit—psychological weight is a feature, not a bug.",
};

const focusTone: Record<MoodProfile["focus"], string> = {
  low: "Low focus tonight: shorter runtimes and clear through-lines so the film carries you.",
  medium: "Moderate attention: layered but legible storytelling.",
  high: "You’ve got bandwidth for density, ambition, and nuance.",
};

export function buildPsychSummary(profile: MoodProfile): string {
  return [
    focusTone[profile.focus],
    escapeTone[profile.escape],
    pacingTone[profile.pacing],
    heavinessTone[profile.heaviness],
    endingTone[profile.ending],
  ].join(" ");
}

export function buildWhySentence(
  profile: MoodProfile,
  title: string,
  genreNames: string[],
): string {
  const hooks = feelingWords[profile.feeling];
  const pick = hooks[Math.floor(Math.random() * hooks.length)];
  const g = genreNames.slice(0, 2).join(" and ");
  return `We’re recommending ${title} because your mood reads as ${profile.feeling.replace(/_/g, " ")}—${pick}. The ${g || "story"} dynamics align with ${endingTone[profile.ending].split("—")[0].trim().toLowerCase()}, matching what you said about endings.`;
}

export function soundtrackVibe(profile: MoodProfile, genres: string[]): string {
  const g = genres[0]?.toLowerCase() ?? "cinema";
  const map: Record<MoodProfile["feeling"], string> = {
    exhausted: "low-pass ambience, sparse piano, rain on windows",
    lonely: "reverb-heavy guitars, late-night synth pads, voicemail hiss",
    inspired: "ascending strings, crisp percussion, daylight brass",
    numb: "drone, granular texture, distant choirs",
    romantic: "warm vinyl crackle, soft strings, breath-close vocals",
    anxious: "ticking percussion, atonal stabs, breath-cycle bass",
    nostalgic: "tape wobble, Mellotron, summer-haze chords",
    overloaded: "minimal score, clear motifs, air between notes",
    ambitious: "propulsive percussion, modern orchestral stabs",
    empty: "hollow rooms, single-instrument themes, fragile highs",
    hopeful: "major-key restraint, slow build, sunrise reverbs",
    heartbroken: "solo piano, restrained strings, long decays",
  };
  return `${map[profile.feeling]} — a ${g} night in headphones.`;
}

export function vibeLine(profile: MoodProfile): string {
  return `${profile.feeling} · ${profile.pacing} pacing · ${profile.heaviness} weight`;
}
