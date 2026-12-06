"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Grid2x2 } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { useLang } from "@/components/experience/LangProvider";
import ModeLink from "@/components/experience/ModeLink";
import { L, type Txt } from "@/lib/i18n";
import { useModeTransition } from "@/components/experience/TransitionProvider";
import { MODES } from "@/lib/modes";
import { useExperience } from "@/lib/store";

/** Playful "character select" stats per mode — flavor only. */
const MODE_STATS: Record<string, [Txt, number][]> = {
  model: [
    [L("Presence", "Presença"), 92],
    [L("Expression", "Expressão"), 88],
    [L("Style", "Estilo"), 90],
  ],
  tech: [
    [L("Logic", "Lógica"), 91],
    [L("Curiosity", "Curiosidade"), 96],
    ["Debugging", 87],
  ],
  athlete: [
    [L("Reflexes", "Reflexos"), 89],
    [L("Grit", "Garra"), 95],
    [L("Competitive", "Competitividade"), 94],
  ],
  leader: [
    [L("Empathy", "Empatia"), 92],
    [L("Initiative", "Iniciativa"), 93],
    [L("Community", "Comunidade"), 90],
  ],
};

export default function CareerSelector() {
  const [active, setActive] = useState(0);
  const { visited } = useExperience();
  const { goTo } = useModeTransition();
  const { t, x } = useLang();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const mode = MODES[active];

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % MODES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + MODES.length) % MODES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = MODES.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <section id="career-select" aria-labelledby="career-title" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-lavender">{t("Select your career mode", "Escolha seu modo de carreira")}</p>
          <h2 id="career-title" className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.92] tracking-tight md:text-6xl">
            {t("One person. Multiple paths.", "Uma pessoa. Vários caminhos.")}
            <br />
            <span className="text-terracotta">{t("Which Helena will you explore?", "Qual Helena você vai explorar?")}</span>
          </h2>
          <p className="mt-6 text-cream/65">{t("Every version tells a different story. Choose your experience.", "Cada versão conta uma história diferente. Escolha sua experiência.")}</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* character cards */}
          <div role="radiogroup" aria-label={t("Career modes", "Modos de carreira")} onKeyDown={onKey} className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {MODES.map((m, i) => {
              const selected = i === active;
              return (
                <button
                  key={m.id}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => (selected ? goTo(m.id) : setActive(i))}
                  onDoubleClick={() => goTo(m.id)}
                  className={`group relative aspect-[3/4.4] overflow-hidden rounded-3xl border text-left transition duration-300 ${
                    selected ? "scale-[1.02] border-transparent" : "border-cream/10 grayscale-[70%] hover:grayscale-0"
                  }`}
                  style={selected ? { boxShadow: `0 0 0 2px ${m.accent}, 0 20px 60px -10px ${m.accent}66` } : undefined}
                >
                  <Image src={m.image} alt="" fill sizes="(max-width: 768px) 45vw, 22vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute left-3 top-3 font-mono text-[11px] text-cream/80">{m.number}</div>
                  {visited.includes(m.id) && (
                    <div className="absolute right-3 top-3 rounded-full bg-cream/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-cream/80 backdrop-blur">
                      {t("visited", "visitado")}
                    </div>
                  )}
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="font-display text-xl font-extrabold uppercase leading-none md:text-2xl">{m.name.split(" ")[0]}</p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-widest" style={{ color: m.accent }}>
                      {x(m.universe)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* preview panel */}
          <div className="glass hud-corners rounded-3xl p-6" style={{ ["--accent" as string]: mode.accent }} aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={mode.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: mode.accent }}>
                  {t("Mode", "Modo")} {mode.number}
                </p>
                <p className="mt-2 font-display text-3xl font-extrabold">{mode.name}</p>
                <p className="mt-2 text-sm text-cream/65">{x(mode.tagline)}</p>

                <dl className="mt-6 space-y-3">
                  {MODE_STATS[mode.id].map(([label, v]) => (
                    <div key={x(label)}>
                      <div className="flex justify-between font-mono text-[11px] uppercase text-cream/60">
                        <dt>{x(label)}</dt>
                        <dd>{v}</dd>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-cream/10">
                        <motion.div className="h-full rounded-full" style={{ background: mode.accent }} initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.6 }} />
                      </div>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 font-mono text-[10px] text-cream/35">{t("* playful stats, not measured.", "* atributos de brincadeira, não medidos.")}</p>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-cream/45">{t("Inside", "Dentro")}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {mode.sections.map((s) => (
                    <li key={s.id} className="rounded-full border border-cream/15 px-2.5 py-1 text-xs text-cream/75">
                      {x(s.label)}
                    </li>
                  ))}
                </ul>

                <ModeLink
                  to={mode.id}
                  className="mt-8 flex items-center justify-between rounded-full px-6 py-4 font-bold text-ink transition hover:brightness-110"
                  style={{ background: mode.accent }}
                >
                  {t("Start", "Iniciar")} {mode.name}
                  <ArrowRight size={18} aria-hidden />
                </ModeLink>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] text-cream/35">{t("Use ← → to choose · Enter to start", "Use ← → para escolher · Enter para iniciar")}</p>

        <ModeLink
          to="all-access"
          className="group mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-cream/20 p-6 transition hover:border-lavender hover:bg-lavender/5 md:flex-row md:items-center"
        >
          <span className="flex items-center gap-4">
            <Grid2x2 className="text-lavender" aria-hidden />
            <span>
              <span className="block font-display text-2xl font-extrabold uppercase">All Access</span>
              <span className="block text-sm text-cream/60">
                {t("In a hurry? The complete Helena on one page — no mode switching.", "Com pressa? A Helena completa numa página só — sem trocar de modo.")}
              </span>
            </span>
          </span>
          <ArrowRight className="text-lavender transition group-hover:translate-x-1" aria-hidden />
        </ModeLink>
      </div>
    </section>
  );
}
