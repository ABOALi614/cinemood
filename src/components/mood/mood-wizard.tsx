"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import type { MoodProfile } from "@/lib/types/mood";
import { useCineMoodStore } from "@/lib/store/cinemood-store";
import { EmotionalRadar } from "@/components/mood/emotional-radar";

const STEPS = [
  {
    key: "feeling",
    title: "How do you feel tonight?",
    subtitle: "No wrong answers. Just truth.",
    type: "chips" as const,
    options: [
      ["exhausted", "Emotionally exhausted"],
      ["lonely", "Lonely"],
      ["inspired", "Inspired"],
      ["numb", "Numb"],
      ["romantic", "Romantic"],
      ["anxious", "Anxious"],
      ["nostalgic", "Nostalgic"],
      ["overloaded", "Mentally overloaded"],
      ["ambitious", "Ambitious"],
      ["empty", "Empty"],
      ["hopeful", "Hopeful"],
      ["heartbroken", "Heartbroken"],
    ],
  },
  {
    key: "focus",
    title: "How much focus do you have?",
    subtitle: "We’ll calibrate runtime & complexity.",
    type: "chips" as const,
    options: [
      ["low", "Very low"],
      ["medium", "Medium"],
      ["high", "High"],
    ],
  },
  {
    key: "ending",
    title: "What kind of ending do you want?",
    subtitle: "Hope, honesty, heartbreak, or room to breathe.",
    type: "chips" as const,
    options: [
      ["happy", "Happy"],
      ["realistic", "Realistic"],
      ["devastating", "Devastating"],
      ["open", "Open ending"],
    ],
  },
  {
    key: "escape",
    title: "Do you want to escape reality?",
    subtitle: "From documentary grounding to full mythic lift-off.",
    type: "chips" as const,
    options: [
      ["full", "Yes, completely"],
      ["maybe", "Maybe"],
      ["no", "No"],
    ],
  },
  {
    key: "pacing",
    title: "What pacing do you want?",
    subtitle: "Breath vs velocity.",
    type: "chips" as const,
    options: [
      ["slow", "Slow & atmospheric"],
      ["balanced", "Balanced"],
      ["intense", "Intense & fast"],
    ],
  },
  {
    key: "heaviness",
    title: "How emotionally heavy should it be?",
    subtitle: "We’ll match the weight you can hold.",
    type: "chips" as const,
    options: [
      ["light", "Light"],
      ["medium", "Medium"],
      ["destructive", "Emotionally destructive"],
    ],
  },
] as const;

type StepKey = (typeof STEPS)[number]["key"];

export function MoodWizard() {
  const router = useRouter();
  const setProfile = useCineMoodStore((s) => s.setProfile);

  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Partial<MoodProfile>>({});

  const progress = useMemo(() => (step + 1) / STEPS.length, [step]);

  const current = STEPS[step];
  const canNext = draft[current.key as StepKey] !== undefined;

  function select(value: string) {
    const k = current.key as StepKey;
    setDraft((d) => ({ ...d, [k]: value } as Partial<MoodProfile>));
  }

  function next() {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
    else finish();
  }

  function back() {
    if (step > 0) setStep((s) => s - 1);
  }

  function finish() {
    const full = draft as MoodProfile;
    if (
      !full.feeling ||
      !full.focus ||
      !full.ending ||
      !full.escape ||
      !full.pacing ||
      !full.heaviness
    )
      return;
    setProfile(full);
    router.push("/discover");
  }

  const previewProfile =
    draft.feeling &&
    draft.focus &&
    draft.ending &&
    draft.escape &&
    draft.pacing &&
    draft.heaviness
      ? (draft as MoodProfile)
      : null;

  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-4 py-10 md:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-xs uppercase tracking-[0.35em] text-[var(--cm-muted)]">
            ← Back
          </Link>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--cm-muted)]">
            Mood room · step {step + 1} / {STEPS.length}
          </p>
        </div>
        <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-white/5">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)]"
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
              >
                <h1 className="font-[family-name:var(--font-display)] text-4xl leading-tight md:text-5xl">
                  {current.title}
                </h1>
                <p className="mt-4 text-[var(--cm-muted)]">{current.subtitle}</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  {current.options.map(([id, label]) => {
                    const active = draft[current.key as StepKey] === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => select(id)}
                        className={`rounded-full border px-5 py-2.5 text-left text-sm transition ${
                          active
                            ? "border-[var(--cm-accent)] bg-white/10 text-[var(--cm-fg)] shadow-[0_0_40px_var(--cm-glow)]"
                            : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/30"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-14 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={back}
                disabled={step === 0}
                className="rounded-full border border-white/10 px-6 py-3 text-xs uppercase tracking-[0.3em] text-zinc-400 disabled:opacity-30"
              >
                Back
              </button>
              <button
                type="button"
                onClick={next}
                disabled={!canNext}
                className="rounded-full bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)] px-8 py-3 text-xs font-semibold uppercase tracking-[0.28em] text-black shadow-[0_0_40px_var(--cm-glow)] disabled:opacity-35"
              >
                {step === STEPS.length - 1 ? "Reveal picks" : "Continue"}
              </button>
            </div>
          </div>

          <aside className="glass-panel h-fit rounded-3xl p-8">
            <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">Live portrait</p>
            <p className="mt-4 text-sm text-zinc-400">
              This radar is a mood compass — it updates as your night takes shape.
            </p>
            <div className="mt-8 flex justify-center">
              <EmotionalRadar profile={previewProfile} />
            </div>
            <div className="mt-8 space-y-3 text-xs text-zinc-500">
              <Row label="Feeling" value={draft.feeling} />
              <Row label="Focus" value={draft.focus} />
              <Row label="Ending" value={draft.ending} />
              <Row label="Escape" value={draft.escape} />
              <Row label="Pacing" value={draft.pacing} />
              <Row label="Weight" value={draft.heaviness} />
            </div>
          </aside>
        </div>
      </div>
    </SiteShell>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 py-2">
      <span className="uppercase tracking-[0.25em]">{label}</span>
      <span className="text-zinc-300">{value ?? "—"}</span>
    </div>
  );
}
