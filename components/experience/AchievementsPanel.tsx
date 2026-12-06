"use client";

import { Lock, RotateCcw, Sparkles, X } from "lucide-react";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { MAIN_SECTIONS } from "@/lib/achievements";
import { resetProgress, useExperience } from "@/lib/store";

export default function AchievementsPanel({ onClose }: { onClose?: () => void }) {
  const { unlocked, visited, rallyBest } = useExperience();
  const pct = Math.round((unlocked.length / ACHIEVEMENTS.length) * 100);

  return (
    <div className="glass rounded-3xl bg-ink/90 p-5 shadow-2xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lavender">Visitor profile</p>
          <p className="mt-1 font-display text-2xl font-extrabold">Player #{String(unlocked.length * 7 + 101).padStart(4, "0")}</p>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close profile" className="rounded-full p-1 text-cream/60 hover:text-cream">
            <X size={16} />
          </button>
        )}
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 font-mono text-center">
        <div className="rounded-2xl bg-cream/5 p-2">
          <dt className="text-[10px] uppercase text-cream/50">Badges</dt>
          <dd className="text-lg font-bold">
            {unlocked.length}/{ACHIEVEMENTS.length}
          </dd>
        </div>
        <div className="rounded-2xl bg-cream/5 p-2">
          <dt className="text-[10px] uppercase text-cream/50">Sections</dt>
          <dd className="text-lg font-bold">
            {visited.length}/{MAIN_SECTIONS.length}
          </dd>
        </div>
        <div className="rounded-2xl bg-cream/5 p-2">
          <dt className="text-[10px] uppercase text-cream/50">Rally best</dt>
          <dd className="text-lg font-bold">{rallyBest}</dd>
        </div>
      </dl>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-cream/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Exploration progress">
        <div className="h-full rounded-full bg-gradient-to-r from-terracotta to-lavender" style={{ width: `${pct}%` }} />
      </div>

      <ul className="mt-4 grid max-h-[50vh] gap-1.5 overflow-y-auto pr-1">
        {ACHIEVEMENTS.map((a) => {
          const done = unlocked.includes(a.id);
          const hidden = a.secret && !done;
          return (
            <li
              key={a.id}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2 ${done ? "bg-lavender/10" : "bg-cream/[0.03] opacity-60"}`}
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${done ? "bg-lavender text-ink" : "bg-cream/10 text-cream/50"}`}>
                {done ? <Sparkles size={14} aria-hidden /> : <Lock size={13} aria-hidden />}
              </span>
              <span className="flex-1">
                <span className="block text-sm font-bold">{hidden ? "???" : a.title}</span>
                <span className="block text-xs text-cream/55">{hidden ? "Secret — keep exploring." : a.description}</span>
              </span>
              <span className="sr-only">{done ? "unlocked" : "locked"}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-[11px] leading-snug text-cream/45">Just for fun — digital badges, not certifications. Saved only in this browser.</p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Reset your badges, visited sections and rally record?")) resetProgress();
          }}
          className="flex shrink-0 items-center gap-1 rounded-full border border-cream/15 px-3 py-1.5 text-[11px] text-cream/60 hover:text-cream"
        >
          <RotateCcw size={12} aria-hidden /> Reset
        </button>
      </div>
    </div>
  );
}
