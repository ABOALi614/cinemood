"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SiteShell } from "@/components/layout/site-shell";

const fade = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
};

export function LandingPage() {
  return (
    <SiteShell>
      <section className="relative isolate min-h-[92dvh] overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-[0.42]"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-mountain-range-at-sunset-3840-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-[var(--cm-bg)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,113,133,0.15),_transparent_55%)]" />
        <div className="relative mx-auto flex min-h-[82dvh] max-w-5xl flex-col items-start justify-end gap-10 px-4 pb-24 pt-32 md:px-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.9 }}
            className="text-xs uppercase tracking-[0.55em] text-zinc-400"
          >
            Not another movie list
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1.05, ease: [0.16, 1, 0.3, 1] as const }}
            className="font-[family-name:var(--font-display)] text-5xl leading-[1.05] md:text-7xl"
          >
            What should your
            <span className="block text-gradient-gold">soul watch tonight?</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.9 }}
            className="max-w-2xl text-lg text-zinc-400 md:text-xl"
          >
            CineMood reads your emotional weather — pacing, endings, escape, and the weight you can
            carry — then finds films that feel like they were pulled from the same sky.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/mood"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)] px-10 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-black shadow-[0_0_60px_var(--cm-glow)]"
            >
              <span className="relative z-10">Enter the mood room</span>
              <span className="absolute inset-0 translate-y-full bg-white/30 transition group-hover:translate-y-0" />
            </Link>
            <Link
              href="/#how"
              className="rounded-full border border-white/15 px-8 py-4 text-xs uppercase tracking-[0.35em] text-zinc-300 transition hover:border-white/40"
            >
              How it thinks
            </Link>
          </motion.div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-4 py-28 md:px-8">
        <motion.div {...fade} className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">The ritual</p>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
            Psychology first.
            <span className="text-zinc-500"> Algorithms second.</span>
          </h2>
        </motion.div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {[
            {
              step: "01",
              t: "Name the weather inside",
              d: "Emotional state, mental bandwidth, how much truth you can take in the ending.",
            },
            {
              step: "02",
              t: "We translate it to cinema",
              d: "Genre DNA, pacing bias, tonal compatibility — scored like a mixtape, not a spreadsheet.",
            },
            {
              step: "03",
              t: "You get reasons, not rows",
              d: "Every pick ships with a psychological why, a compatibility read, and a soundtrack vibe.",
            },
          ].map((x, i) => (
            <motion.div
              key={x.step}
              {...fade}
              transition={{ ...fade.transition, delay: i * 0.1 }}
              className="glass-panel rounded-3xl p-8"
            >
              <p className="text-xs font-semibold tracking-[0.4em] text-[var(--cm-accent)]">{x.step}</p>
              <h3 className="mt-5 text-xl font-medium">{x.t}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[var(--cm-muted)]">{x.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-gradient-to-b from-black/40 to-transparent py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <motion.div {...fade} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">Moods we speak</p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl">Categories of feeling</h2>
            </div>
            <p className="max-w-md text-sm text-[var(--cm-muted)]">
              Not genres — states. Choose the one that hums closest to your ribcage.
            </p>
          </motion.div>
          <div className="mt-14 flex flex-wrap gap-3">
            {[
              "Emotionally exhausted",
              "Lonely",
              "Inspired",
              "Numb",
              "Romantic",
              "Anxious",
              "Nostalgic",
              "Overloaded",
              "Ambitious",
              "Empty",
              "Hopeful",
              "Heartbroken",
            ].map((m, i) => (
              <motion.span
                key={m}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.22em] text-zinc-300"
              >
                {m}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-28 md:px-8">
        <motion.div {...fade} className="glass-panel relative overflow-hidden rounded-[2rem] p-10 md:p-16">
          <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-[var(--cm-accent)] opacity-15 blur-3xl" />
          <div className="relative grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">
                Emotional AI engine
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
                “Why this film?”
                <span className="block text-zinc-500">answered every time.</span>
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-[var(--cm-muted)]">
                We generate mood analysis, compatibility scores, and poetic reasoning — the kind of
                explanation you’d get from a programmer who secretly wanted to be a therapist and a
                projectionist.
              </p>
            </div>
            <div className="space-y-4 text-sm text-zinc-300">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500">Mood read</p>
                <p className="mt-3 leading-relaxed">
                  “Low focus · open ending · wants escape without numbness — lean atmospheric sci‑fi with
                  human stakes.”
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500">Psych summary</p>
                <p className="mt-3 leading-relaxed">
                  Generated live from your selections — not a canned paragraph. Swap one variable, the whole
                  emotional calculus shifts.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="border-t border-white/5 py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <motion.div {...fade} className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">Signal</p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl">Trending emotional picks</h2>
            </div>
            <Link href="/mood" className="text-sm text-[var(--cm-accent)] underline-offset-4 hover:underline">
              Calibrate your night →
            </Link>
          </motion.div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {["Isolation cinema", "Soft hope", "Controlled chaos"].map((label, i) => (
              <motion.div
                key={label}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.08 }}
                className="glass-panel group relative overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={`https://image.tmdb.org/t/p/w780${i === 0 ? "/sAtoMqDVy9SBULKzF2cuUkLzN7m.jpg" : i === 1 ? "/xJHokMbljvjADYdit5fK5VQsXEG.jpg" : "/hiKmpZMGZsrkA3cdce9a7AosmSi.jpg"}`}
                    alt=""
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <p className="absolute bottom-4 left-4 text-xs uppercase tracking-[0.35em] text-zinc-200">
                    {label}
                  </p>
                </div>
                <div className="p-5 text-sm text-[var(--cm-muted)]">
                  A rotating snapshot of what late-night watchers are leaning into — updated from live TMDB
                  metadata.
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <motion.h2 {...fade} className="font-[family-name:var(--font-display)] text-4xl">
            Atmosphere gallery
          </motion.h2>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <motion.div
                key={n}
                {...fade}
                className="glass-panel relative aspect-[3/4] overflow-hidden rounded-2xl"
              >
                <div
                  className="absolute inset-0 animate-aurora opacity-70"
                  style={{
                    background: `conic-gradient(from ${n * 70}deg, var(--cm-accent), transparent, var(--cm-accent-2))`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <p className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.45em] text-zinc-300">
                  Frame {n}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 md:px-8">
        <motion.div {...fade} className="grid gap-10 md:grid-cols-3">
          {[
            {
              q: "It felt like the UI wrapped around my anxiety instead of shouting at me.",
              a: "Maya · writer",
            },
            {
              q: "The explanations are unnervingly accurate — like letterboxd meets therapy.",
              a: "Leo · editor",
            },
            {
              q: "I finally have language for why a film fit the night.",
              a: "Noor · composer",
            },
          ].map((t) => (
            <div key={t.a} className="glass-panel rounded-2xl p-8">
              <p className="text-sm leading-relaxed text-zinc-300">“{t.q}”</p>
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-zinc-500">{t.a}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <footer className="border-t border-white/5 bg-black/60 py-14">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 px-4 md:flex-row md:px-8">
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl">CineMood</p>
            <p className="mt-3 max-w-sm text-sm text-[var(--cm-muted)]">
              Built for seekers — portfolio-grade emotional UX, real TMDB depth, fake-AI reasoning that’s
              uncomfortably good.
            </p>
          </div>
          <div className="flex flex-wrap gap-8 text-sm text-[var(--cm-muted)]">
            <Link href="/mood" className="hover:text-white">
              Mood room
            </Link>
            <Link href="/discover" className="hover:text-white">
              Discover
            </Link>
            <Link href="/timeline" className="hover:text-white">
              Timeline
            </Link>
            <a href="https://www.themoviedb.org/" className="hover:text-white" target="_blank" rel="noreferrer">
              TMDB
            </a>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-4 text-center text-[10px] uppercase tracking-[0.45em] text-zinc-600 md:px-8">
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </footer>
    </SiteShell>
  );
}
