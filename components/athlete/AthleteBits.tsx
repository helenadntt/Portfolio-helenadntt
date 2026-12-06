"use client";

import { Lock, Trophy } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useLang } from "@/components/experience/LangProvider";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { L, type Txt } from "@/lib/i18n";
import { useExperience } from "@/lib/store";

export function RallyBadges() {
  const { t, x } = useLang();
  const { unlocked, rallyBest } = useExperience();
  const rally = ACHIEVEMENTS.filter((a) => a.group === "Rally");
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-orange">{t("Digital achievements · Rally Mode", "Conquistas digitais · Rally Mode")}</p>
        <p className="font-mono text-xs text-cream/60">
          {t("Your record:", "Seu recorde:")} <span className="font-bold text-cream">{rallyBest}</span>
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
                <span className="block text-xs text-cream/60">{x(a.description)}</span>
              </span>
              <span className="sr-only">{done ? t("unlocked", "desbloqueada") : t("locked", "bloqueada")}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[11px] text-cream/40">{t("Game badges for visitors — not real-world titles.", "Medalhas do jogo para visitantes — não são títulos reais.")}</p>
    </div>
  );
}

const TRAINING: { src: string; alt: Txt }[] = [
  { src: "/images/athlete/beach-kick.webp", alt: L("Helena controlling a futevôlei ball with her foot on a beach court", "Helena dominando a bola de futevôlei com o pé na quadra de areia") },
  { src: "/images/athlete/net-jump.webp", alt: L("Helena jumping at the net during a night game", "Helena saltando na rede durante um jogo à noite") },
  { src: "/images/athlete/beach-dig.webp", alt: L("Helena reaching for the ball on the beach, wearing sunglasses", "Helena buscando a bola na praia, de óculos escuros") },
  { src: "/images/athlete/sport-kick.webp", alt: L("Helena kicking a ball high during a futevôlei rally", "Helena levantando a bola num rally de futevôlei") },
  { src: "/images/athlete/ball-set.webp", alt: L("Helena setting the ball in the sand before a play", "Helena ajeitando a bola na areia antes de uma jogada") },
  { src: "/images/athlete/beach-volley.webp", alt: L("Helena kicking the ball on a sunny beach court", "Helena chutando a bola numa quadra de areia ensolarada") },
  { src: "/images/athlete/focus-stance.webp", alt: L("Helena in a ready stance, focused on the game", "Helena em posição de espera, focada no jogo") },
  { src: "/images/athlete/net-reach.webp", alt: L("Helena reaching at the net under the lights", "Helena alcançando a bola na rede sob os refletores") },
  { src: "/images/athlete/beach-smile.webp", alt: L("Helena smiling on the beach holding a ball", "Helena sorrindo na praia segurando uma bola") },
  { src: "/images/athlete/low-stance.webp", alt: L("Helena low in a defensive stance", "Helena agachada em posição defensiva") },
];

/** Horizontal "broadcast replay" strip with a focus frame. */
export function TrainingReel() {
  const { t, x } = useLang();
  const [active, setActive] = useState(0);
  const current = TRAINING[active];
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-orange/30 lg:aspect-auto lg:min-h-[560px]">
        <Image key={current.src} src={current.src} alt={x(current.alt)} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-widest">
          <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden /> replay {String(active + 1).padStart(2, "0")}/{TRAINING.length}
        </div>
      </div>
      <ul className="grid grid-cols-5 gap-2 lg:grid-cols-2" aria-label={t("Choose a photo", "Escolha uma foto")}>
        {TRAINING.map((item, i) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={x(item.alt)}
              className={`relative block aspect-square w-full overflow-hidden rounded-xl border-2 transition ${i === active ? "border-orange" : "border-transparent opacity-60 hover:opacity-100"}`}
            >
              <Image src={item.src} alt="" fill sizes="160px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
