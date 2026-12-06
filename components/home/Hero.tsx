"use client";

import { motion, type MotionValue, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import HiddenBall from "@/components/experience/HiddenBall";
import { useLang } from "@/components/experience/LangProvider";
import { PROFILE } from "@/lib/content";
import { CV_PDF } from "@/lib/cv";

const STICKERS = [
  { label: "</dev>", cls: "left-[-8%] top-[14%] bg-lavender text-ink rotate-[-8deg]", depth: 30 },
  { label: "futevôlei ⚡", cls: "right-[-10%] top-[34%] bg-orange text-ink rotate-[6deg]", depth: 45 },
  { label: "class rep", pt: "representante", cls: "left-[-4%] bottom-[18%] bg-cream text-ink rotate-[4deg]", depth: 20 },
  { label: "AWS SBG", cls: "right-[-6%] bottom-[8%] bg-terracotta text-cream rotate-[-5deg]", depth: 38 },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 14 });
  const [scan, setScan] = useState(false);
  const { lang, t, x } = useLang();
  const pdf = CV_PDF[lang];

  return (
    <section aria-labelledby="hero-title" className="relative min-h-[100svh] overflow-hidden px-5 pb-16 pt-28 md:px-8 md:pt-32">
      {/* animated background blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="float absolute -left-32 top-20 h-96 w-96 rounded-full bg-terracotta/25 blur-[100px]" />
        <div className="float absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-lavender/20 blur-[120px] [animation-delay:-3s]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-cream/80">
              <span className="pulse-dot h-2 w-2 rounded-full bg-orange" aria-hidden />
              Status: {x(PROFILE.status)}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-cream/45">{x(PROFILE.location)}</span>
          </div>

          <h1 id="hero-title" className="mt-8 font-display text-[clamp(2.4rem,4.9vw,5.4rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
            <span className="block">{t("Not just code.", "Não só código.")}</span>
            <span className="text-outline block text-lavender">{t("Not just a game.", "Não só um jogo.")}</span>
            <span className="block">
              {t("A little bit of", "Um pouco de")} <span className="text-terracotta">{t("everything.", "tudo.")}</span>
            </span>
          </h1>

          <p className="mt-8 font-mono text-sm uppercase tracking-[0.2em] text-cream/80">
            {t("Computer Science student. Developer. Athlete. Creative mind.", "Estudante de Computação. Dev. Atleta. Mente criativa.")}
          </p>
          <p className="mt-5 max-w-xl leading-7 text-cream/65">
            {t("I'm", "Eu sou a")} <strong className="text-cream">Helena Trombetta</strong>. {x(PROFILE.shortBio)}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#career-select"
              className="group inline-flex items-center gap-3 rounded-full bg-cream px-7 py-4 font-bold text-ink transition hover:bg-terracotta hover:text-cream"
            >
              {t("Select your career mode", "Escolha seu modo de carreira")}
              <ArrowDown size={18} className="transition group-hover:translate-y-0.5" aria-hidden />
            </a>
            <a
              href={pdf.href}
              download={pdf.filename}
              className="group inline-flex items-center gap-2.5 rounded-full border border-cream/25 px-6 py-4 font-bold text-cream transition hover:border-lavender hover:text-lavender"
            >
              <Download size={17} className="transition group-hover:translate-y-0.5" aria-hidden />
              {t("Download CV", "Baixar CV")}
            </a>
          </div>
          <p className="mt-4 font-mono text-xs text-cream/40">
            {t("or press", "ou aperte")} <kbd className="rounded border border-cream/20 px-1.5 py-0.5">↓</kbd> {t("and explore", "e explore")}
          </p>
        </div>

        {/* interactive portrait */}
        <motion.div
          className="relative mx-auto w-full max-w-[420px] [perspective:1000px]"
          onPointerMove={(e) => {
            if (reduce) return;
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
            setScan(false);
          }}
          onPointerEnter={() => setScan(true)}
        >
          <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
            <div className="hud-corners relative aspect-[2/3] overflow-hidden rounded-[2rem] border border-cream/15 [--accent:#C66B4E]">
              <Image
                src="/images/model/studio-06.webp"
                alt={t("Portrait of Helena Trombetta, red curly hair, in a dark green studio", "Retrato de Helena Trombetta, cabelo ruivo cacheado, num estúdio verde-escuro")}
                fill
                preload
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              {/* scanline */}
              <motion.div
                aria-hidden
                className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-lavender/25 to-transparent"
                animate={scan && !reduce ? { top: ["-20%", "110%"] } : { top: "-30%" }}
                transition={{ duration: 1.6, repeat: scan ? Infinity : 0, ease: "linear" }}
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-widest text-cream/80">
                <span>
                  subject: helena_trombetta
                  <br />
                  build: v2026.12
                </span>
                <span className="text-right text-orange">
                  hair.color
                  <br />= #C66B4E
                </span>
              </div>
            </div>

            {STICKERS.map((s) => (
              <Sticker key={s.label} mx={mx} my={my} label={s.pt ? t(s.label, s.pt) : s.label} cls={s.cls} depth={s.depth} />
            ))}
          </motion.div>
          <HiddenBall className="absolute -top-6 right-6" size={34} />
        </motion.div>
      </div>

      {/* marquee */}
      <div aria-hidden className="relative mt-20 overflow-hidden border-y border-cream/10 py-3 font-display text-2xl font-bold uppercase text-cream/20">
        <div className="marquee flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10">
              {[0, 1].map((r) => (
                <span key={r} className="flex gap-10">
                  {[t("Model", "Modelo"), "Dev", t("Athlete", "Atleta"), t("Leader", "Líder"), t("Curious mind", "Mente curiosa")].map((w) => (
                    <span key={w} className="flex gap-10">
                      <span>{w}</span>✦
                    </span>
                  ))}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sticker({ mx, my, label, cls, depth }: { mx: MotionValue<number>; my: MotionValue<number>; label: string; cls: string; depth: number }) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(my, [-0.5, 0.5], [-depth, depth]);
  return (
    <motion.span aria-hidden style={{ x, y }} className={`absolute rounded-full px-3 py-1.5 font-mono text-[11px] font-bold shadow-lg ${cls}`}>
      {label}
    </motion.span>
  );
}
