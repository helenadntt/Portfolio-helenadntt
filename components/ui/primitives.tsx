"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  kicker,
  title,
  accent,
  intro,
  id,
}: {
  kicker: string;
  title: ReactNode;
  accent?: ReactNode;
  intro?: ReactNode;
  id?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">{kicker}</p>
      <h2 id={id} className="mt-4 font-display text-[1.9rem] font-extrabold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl">
        {title}
        {accent && (
          <>
            <br />
            <span className="text-accent">{accent}</span>
          </>
        )}
      </h2>
      {intro && <p className="mt-6 max-w-xl text-base leading-7 text-cream/70">{intro}</p>}
    </Reveal>
  );
}

/** Visibly marks content that is waiting for Helena's real information. */
export function PlaceholderTag({ children = "Placeholder — awaiting real content" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-orange/60 bg-orange/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-orange">
      <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden />
      {children}
    </span>
  );
}

export function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative px-5 py-24 md:px-8 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
