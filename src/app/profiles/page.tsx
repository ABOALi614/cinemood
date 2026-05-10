"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { SiteShell } from "@/components/layout/site-shell";
import { useCineMoodStore } from "@/lib/store/cinemood-store";

export default function ProfilesPage() {
  const router = useRouter();
  const profiles = useCineMoodStore((s) => s.profiles);
  const remove = useCineMoodStore((s) => s.removeProfile);
  const setProfile = useCineMoodStore((s) => s.setProfile);

  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-4 py-12 md:px-8">
        <p className="text-xs uppercase tracking-[0.45em] text-[var(--cm-muted)]">Saved embers</p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl md:text-5xl">
          Emotional profiles
        </h1>
        <p className="mt-4 max-w-xl text-sm text-[var(--cm-muted)]">
          Revisit a constellation of choices — tap to load it back into your session before discovering.
        </p>

        <div className="mt-14 space-y-5">
          {profiles.length === 0 && <p className="text-zinc-500">No saved profiles yet.</p>}
          {profiles.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-panel flex flex-col gap-4 rounded-3xl p-6 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h2 className="text-2xl">{p.name}</h2>
                <p className="mt-2 text-sm text-zinc-400">
                  {p.mood.feeling} · {p.mood.pacing} · {p.mood.heaviness} · saved{" "}
                  {new Date(p.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setProfile(p.mood);
                    router.push("/discover");
                  }}
                  className="rounded-full bg-gradient-to-r from-[var(--cm-accent)] to-[var(--cm-accent-2)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-black"
                >
                  Load &amp; discover
                </button>
                <Link
                  href="/discover"
                  className="rounded-full border border-white/15 px-5 py-2 text-xs uppercase tracking-[0.25em] text-zinc-200"
                >
                  Go to picks
                </Link>
                <button
                  type="button"
                  onClick={() => remove(p.id)}
                  className="text-xs uppercase tracking-[0.25em] text-zinc-500 hover:text-rose-400"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
