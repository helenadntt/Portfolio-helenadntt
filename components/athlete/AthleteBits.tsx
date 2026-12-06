"use client";

import { Lock, Trophy } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { useExperience } from "@/lib/store";

export function RallyBadges() {
  const { unlocked, rallyBest } = useExperience();
  const rally = ACHIEVEMENTS.filter((a) => a.group === "Rally");
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-orange">Digital achievements · Rally Mode</p>
        <p className="font-mono text-xs text-cream/60">
          Your record: <span className="font-bold text-cream">{rallyBest}</span>
        </p>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {rally.map((a) => {
          const done = unlocked.includes(a.id);
          return (
            <li key={a.id} className={`flex items-center gap-4 rounded-2xl border p-4 ${done ? "border-orange bg-orange/10" : "border-cream/10 opacity-60"}`}>
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${done ? "bg-orange text-ink" : "bg-cream/10"}`}>
                {done ? <Trophy size={18} aria-hidden /> : <Lock size={16} aria-hidden />}
              </span>
              <span>
                <span className="block font-display font-bold uppercase">{a.title}</span>
                <span className="block text-xs text-cream/60">{a.description}</span>
              </span>
              <span className="sr-only">{done ? "unlocked" : "locked"}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[11px] text-cream/40">Game badges for visitors — not real-world titles.</p>
    </div>
  );
}

const TRAINING = [
  { src: "/images/athlete/beach-kick.webp", alt: "Helena controlling a futevôlei ball with her foot on a beach court" },
  { src: "/images/athlete/net-jump.webp", alt: "Helena jumping at the net during a night game" },
  { src: "/images/athlete/beach-dig.webp", alt: "Helena reaching for the ball on the beach, wearing sunglasses" },
  { src: "/images/athlete/sport-kick.webp", alt: "Helena kicking a ball high during a futevôlei rally" },
  { src: "/images/athlete/ball-set.webp", alt: "Helena setting the ball in the sand before a play" },
  { src: "/images/athlete/beach-volley.webp", alt: "Helena kicking the ball on a sunny beach court" },
  { src: "/images/athlete/focus-stance.webp", alt: "Helena in a ready stance, focused on the game" },
  { src: "/images/athlete/net-reach.webp", alt: "Helena reaching at the net under the lights" },
  { src: "/images/athlete/beach-smile.webp", alt: "Helena smiling on the beach holding a ball" },
  { src: "/images/athlete/low-stance.webp", alt: "Helena low in a defensive stance" },
];

/** Horizontal "broadcast replay" strip with a focus frame. */
export function TrainingReel() {
  const [active, setActive] = useState(0);
  const current = TRAINING[active];
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-orange/30 lg:aspect-auto lg:min-h-[560px]">
        <Image key={current.src} src={current.src} alt={current.alt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-widest">
          <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden /> replay {String(active + 1).padStart(2, "0")}/{TRAINING.length}
        </div>
      </div>
      <ul className="grid grid-cols-5 gap-2 lg:grid-cols-2" aria-label="Choose a photo">
        {TRAINING.map((t, i) => (
          <li key={t.src}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={t.alt}
              className={`relative block aspect-square w-full overflow-hidden rounded-xl border-2 transition ${i === active ? "border-orange" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <Image src={t.src} alt="" fill sizes="160px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
