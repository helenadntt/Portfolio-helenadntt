"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { useLang } from "@/components/experience/LangProvider";
import { PORTRAIT_FACTS } from "@/lib/content";
import { L, type Txt } from "@/lib/i18n";

const EXPRESSIONS: { src: string; label: Txt; alt: Txt }[] = [
  { src: "/images/model/studio-06.webp", label: L("Intense", "Intenso"), alt: L("Intense close portrait", "Retrato fechado intenso") },
  { src: "/images/model/studio-03.webp", label: L("Playful", "Descontraído"), alt: L("Playful pose with arm over head", "Pose descontraída com o braço sobre a cabeça") },
  { src: "/images/model/studio-12.webp", label: L("Calm", "Calmo"), alt: L("Calm portrait with eyes closed", "Retrato calmo com os olhos fechados") },
  { src: "/images/model/studio-09.webp", label: L("Cozy", "Aconchegante"), alt: L("Cozy portrait in a knitted hood", "Retrato aconchegante com capuz de tricô") },
];

const PALETTE: [Txt, string][] = [
  [L("Curl copper", "Cobre dos cachos"), "#C66B4E"],
  [L("Studio olive", "Oliva de estúdio"), "#3E4435"],
  [L("Warm skin", "Pele quente"), "#E9C9A0"],
  [L("Shadow plum", "Ameixa de sombra"), "#452B48"],
  [L("Paper cream", "Creme de papel"), "#F6F0E7"],
];

/** Portrait with hidden hotspots that reveal playful (true) facts + an expression switcher. */
export default function InteractivePortrait() {
  const [fact, setFact] = useState<number | null>(null);
  const [expr, setExpr] = useState(0);
  const { t, x } = useLang();

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="relative mx-auto aspect-[2/3] w-full max-w-md overflow-hidden rounded-[2rem]">
        <AnimatePresence mode="popLayout">
          <motion.div key={expr} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <Image src={EXPRESSIONS[expr].src} alt={x(EXPRESSIONS[expr].alt)} fill sizes="(max-width: 1024px) 90vw, 450px" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        {PORTRAIT_FACTS.map((f, i) => {
          const label = x(f.label);
          return (
            <button
              key={label}
              type="button"
              onClick={() => setFact(fact === i ? null : i)}
              onMouseEnter={() => setFact(i)}
              aria-pressed={fact === i}
              aria-label={t(`Reveal fact: ${label}`, `Revelar fato: ${label}`)}
              className="group absolute z-10 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ left: `${f.x}%`, top: `${f.y}%` }}
            >
              <span className={`absolute h-9 w-9 rounded-full border border-cream/70 ${fact === i ? "" : "animate-ping"}`} aria-hidden />
              <span className="h-3 w-3 rounded-full bg-cream shadow-[0_0_12px_#F6F0E7]" aria-hidden />
            </button>
          );
        })}
        <AnimatePresence>
          {fact !== null && (
            <motion.div
              key={fact}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass absolute inset-x-4 bottom-4 z-20 rounded-2xl bg-ink/70 p-4"
              aria-live="polite"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-terracotta">{x(PORTRAIT_FACTS[fact].label)}</p>
              <p className="mt-1 text-sm text-cream">{x(PORTRAIT_FACTS[fact].text)}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col justify-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/50">{t("Expressions", "Expressões")}</p>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={t("Choose an expression", "Escolha uma expressão")}>
          {EXPRESSIONS.map((e, i) => (
            <button
              key={e.src}
              type="button"
              role="radio"
              aria-checked={expr === i}
              onClick={() => setExpr(i)}
              className={`rounded-full px-4 py-2 font-display text-sm font-bold uppercase transition ${expr === i ? "bg-cream text-ink" : "border border-cream/20 text-cream/70 hover:text-cream"}`}
            >
              {x(e.label)}
            </button>
          ))}
        </div>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.3em] text-cream/50">{t("Palette pulled from the shoot", "Paleta tirada do ensaio")}</p>
        <ul className="mt-3 grid grid-cols-5 gap-2">
          {PALETTE.map(([nameTxt, hex]) => {
            const name = x(nameTxt);
            return (
              <li key={hex}>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(hex)}
                  className="group block w-full text-left"
                  aria-label={t(`Copy ${name} ${hex}`, `Copiar ${name} ${hex}`)}
                >
                  <span className="block aspect-square rounded-xl border border-cream/10 transition group-hover:-translate-y-1" style={{ background: hex }} />
                  <span className="mt-2 block text-[11px] text-cream/70">{name}</span>
                  <span className="block font-mono text-[10px] text-cream/40 group-hover:text-cream">{hex}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 max-w-md leading-7 text-cream/65">
          {t(
            "Hover or tap the glowing points on the portrait. Every fact is true — even the one about the hair.",
            "Passe o mouse ou toque nos pontos brilhantes do retrato. Todo fato é real — até o do cabelo.",
          )}
        </p>
      </div>
    </div>
  );
}
