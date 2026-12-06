"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Grid2x2, Repeat2, Send, Trophy, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { destinationFromPath, MODE_BY_ID, MODES } from "@/lib/modes";
import { useExperience } from "@/lib/store";
import AchievementsPanel from "./AchievementsPanel";
import ModeLink from "./ModeLink";

export default function GlobalNav() {
  const pathname = usePathname();
  const dest = destinationFromPath(pathname);
  const { unlocked } = useExperience();
  const [panel, setPanel] = useState<"switch" | "profile" | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const modeLabel =
    dest === "home"
      ? "Career select"
      : dest === "all-access"
        ? "All Access"
        : dest === "contact"
          ? "Contact"
          : MODE_BY_ID[dest].name;
  const modeColor = dest in MODE_BY_ID ? MODE_BY_ID[dest as keyof typeof MODE_BY_ID].accent : "#A98BCB";

  // Close panels with Escape or click outside
  useEffect(() => {
    if (!panel) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setPanel(null);
    }
    function onClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setPanel(null);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [panel]);

  const close = () => setPanel(null);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div ref={panelRef} className="relative mx-auto max-w-7xl">
        <nav
          aria-label="Global"
          className="glass flex items-center justify-between gap-2 rounded-full py-2 pl-3 pr-2 sm:pl-4 shadow-[0_10px_40px_rgb(0_0_0/0.35)]"
        >
          <ModeLink to="home" className="group flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-terracotta text-xs text-cream transition group-hover:rotate-12">
              H
            </span>
            <span className="text-base sm:text-lg">
              HELENA<span className="text-terracotta">.EXE</span>
            </span>
          </ModeLink>

          <div
            className="hidden items-center gap-2 rounded-full border border-cream/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-cream/70 md:flex"
            aria-live="polite"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: modeColor }} aria-hidden />
            <span className="sr-only">Current mode:</span>
            {modeLabel}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPanel(panel === "switch" ? null : "switch")}
              aria-expanded={panel === "switch"}
              aria-controls="switch-panel"
              className="flex items-center gap-2 rounded-full bg-cream px-3 py-2 text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-terracotta hover:text-cream md:px-4"
            >
              <Repeat2 size={15} aria-hidden />
              <span className="hidden sm:inline">Switch career</span>
              <span className="sm:hidden">Switch</span>
            </button>
            <ModeLink
              to="all-access"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-wider text-cream/80 transition hover:text-cream lg:flex"
            >
              <Grid2x2 size={15} aria-hidden /> All Access
            </ModeLink>
            <ModeLink
              to="contact"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-wider text-cream/80 transition hover:text-cream sm:flex"
              aria-label="Contact"
            >
              <Send size={15} aria-hidden /> <span className="hidden sm:inline">Contact</span>
            </ModeLink>
            <button
              type="button"
              onClick={() => setPanel(panel === "profile" ? null : "profile")}
              aria-expanded={panel === "profile"}
              aria-controls="profile-panel"
              aria-label={`Your achievements: ${unlocked.length} of ${ACHIEVEMENTS.length} unlocked`}
              className="relative grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream transition hover:border-lavender hover:text-lavender"
            >
              <Trophy size={16} aria-hidden />
              {unlocked.length > 0 && (
                <span className="absolute -right-0.5 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-lavender px-1 font-mono text-[10px] font-bold text-ink">
                  {unlocked.length}
                </span>
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {panel === "switch" && (
            <motion.div
              id="switch-panel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass absolute right-0 mt-3 w-full max-w-md rounded-3xl bg-ink/90 p-3 shadow-2xl"
            >
              <div className="flex items-center justify-between px-3 pb-2 pt-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/60">Select your career mode</p>
                <button type="button" onClick={close} aria-label="Close" className="rounded-full p-1 text-cream/60 hover:text-cream">
                  <X size={16} />
                </button>
              </div>
              <ul className="grid gap-1">
                {MODES.map((m) => (
                  <li key={m.id}>
                    <ModeLink
                      to={m.id}
                      onClick={close}
                      aria-current={dest === m.id ? "page" : undefined}
                      className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5"
                    >
                      <span className="font-mono text-xs text-cream/40">{m.number}</span>
                      <span className="h-8 w-1 rounded-full" style={{ background: m.accent }} aria-hidden />
                      <span className="flex-1">
                        <span className="block font-display text-lg font-bold">{m.name}</span>
                        <span className="block text-xs text-cream/55">{m.universe}</span>
                      </span>
                      {dest === m.id && <span className="font-mono text-[10px] uppercase text-lavender">active</span>}
                    </ModeLink>
                  </li>
                ))}
                <li className="mt-1 border-t border-cream/10 pt-1">
                  <ModeLink
                    to="all-access"
                    onClick={close}
                    className="flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5"
                  >
                    <Grid2x2 size={18} className="text-lavender" aria-hidden />
                    <span className="flex-1 font-display font-bold">All Access — the complete Helena</span>
                  </ModeLink>
                </li>
                <li>
                  <ModeLink to="contact" onClick={close} className="flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5">
                    <Send size={18} className="text-lavender" aria-hidden />
                    <span className="flex-1 font-display font-bold">Contact — open a channel</span>
                  </ModeLink>
                </li>
                <li>
                  <ModeLink to="home" onClick={close} className="flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5">
                    <Repeat2 size={18} className="text-terracotta" aria-hidden />
                    <span className="flex-1 font-display font-bold">Back to career select</span>
                  </ModeLink>
                </li>
              </ul>
            </motion.div>
          )}
          {panel === "profile" && (
            <motion.div
              id="profile-panel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute right-0 mt-3 w-full max-w-md"
            >
              <AchievementsPanel onClose={close} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
