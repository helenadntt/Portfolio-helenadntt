"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import type { MainSection } from "@/lib/achievements";
import { MODE_BY_ID, MODES, type ModeId } from "@/lib/modes";
import { visit } from "@/lib/store";
import HiddenBall from "./HiddenBall";
import ModeLink from "./ModeLink";

/** Marks a main section as visited (drives Curious Mind / Full Access etc.). */
export function VisitTracker({ section }: { section: MainSection }) {
  useEffect(() => {
    visit(section);
  }, [section]);
  return null;
}

export function ModeSubNav({ mode }: { mode: ModeId }) {
  const m = MODE_BY_ID[mode];
  return (
    <nav aria-label={`${m.name} sections`} className="sticky top-[76px] z-40 px-3 md:top-[84px] md:px-6">
      <ul className="glass mx-auto flex max-w-7xl gap-1 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
        {m.sections.map((s, i) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              className="block rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-cream/70 transition hover:bg-accent hover:text-ink"
            >
              <span className="text-accent/70">0{i + 1}</span> {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ModeFooter({ mode }: { mode?: ModeId }) {
  const others = MODES.filter((m) => m.id !== mode);
  return (
    <footer className="relative border-t border-cream/10 px-5 pb-28 pt-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-cream/50">Switch dimension</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((m) => (
            <ModeLink
              key={m.id}
              to={m.id}
              className="group flex items-center justify-between rounded-2xl border border-cream/10 p-5 transition hover:border-cream/30 hover:bg-cream/5"
            >
              <span>
                <span className="block font-mono text-[10px] text-cream/40">MODE {m.number}</span>
                <span className="block font-display text-xl font-bold">{m.name}</span>
              </span>
              <ArrowRight className="transition group-hover:translate-x-1" style={{ color: m.accent }} aria-hidden />
            </ModeLink>
          ))}
          <ModeLink
            to="contact"
            className="group flex items-center justify-between rounded-2xl bg-cream p-5 text-ink transition hover:bg-terracotta hover:text-cream"
          >
            <span>
              <span className="block font-mono text-[10px] opacity-60">END OF LINE</span>
              <span className="block font-display text-xl font-bold">Let&apos;s talk</span>
            </span>
            <ArrowRight className="transition group-hover:translate-x-1" aria-hidden />
          </ModeLink>
        </div>
        <div className="mt-14 flex items-center justify-between font-mono text-[11px] text-cream/40">
          <span>HELENA.EXE © 2026 · Helena Trombetta</span>
          <span className="flex items-center gap-3">
            process exited with code 0
            <HiddenBall size={18} />
          </span>
        </div>
      </div>
    </footer>
  );
}

export function ModeHero({
  mode,
  children,
  aside,
}: {
  mode: ModeId;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  const m = MODE_BY_ID[mode];
  return (
    <header className="relative overflow-hidden px-5 pb-14 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto grid max-w-7xl items-end gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-accent">
            Mode {m.number} · {m.universe}
          </p>
          <h1 className="mt-4 font-display text-[clamp(3.2rem,11vw,10rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
            {m.name.split(" ")[0]}
            <span className="text-outline block text-accent">{m.name.split(" ")[1]}</span>
          </h1>
          {children}
        </div>
        {aside}
      </div>
    </header>
  );
}
