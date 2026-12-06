"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { SOCIALS } from "@/lib/content";

const HANDSHAKE = ["> ping helena.exe", "64 bytes from helena: curiosity=∞ time=0.4ms", "> handshake --protocol=human", "Connection established. Let's create something."];

export default function ContactSection({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduce = useReducedMotion();
  const show = inView || reduce;

  return (
    <section aria-labelledby="contact-title" className={`relative overflow-hidden px-5 md:px-8 ${compact ? "py-24" : "min-h-[100svh] pb-24 pt-36"}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-terracotta/15 blur-[140px]" />
      </div>
      <div ref={ref} className="relative mx-auto max-w-7xl">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-lavender">End of line · open channel</p>
        <h2 id="contact-title" className="mt-4 font-display text-[clamp(2.6rem,8vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight">
          Ready to build
          <br />
          something <span className="text-terracotta">interesting?</span>
        </h2>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="rounded-2xl border border-lavender/30 bg-[#141011] p-5 font-mono text-sm" aria-live="polite">
            {HANDSHAKE.map((l, i) => (
              <motion.p
                key={l}
                initial={{ opacity: 0 }}
                animate={show ? { opacity: 1 } : {}}
                transition={{ delay: reduce ? 0 : 0.3 + i * 0.45 }}
                className={i === HANDSHAKE.length - 1 ? "mt-2 text-lg font-bold text-lavender" : l.startsWith(">") ? "text-cream" : "text-cream/55"}
              >
                {l}
                {i === HANDSHAKE.length - 1 && <span className="blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-lavender" aria-hidden />}
              </motion.p>
            ))}
          </div>

          <ul className="grid gap-3">
            {SOCIALS.map((s, i) => (
              <motion.li key={s.id} initial={{ opacity: 0, x: 20 }} animate={show ? { opacity: 1, x: 0 } : {}} transition={{ delay: reduce ? 0 : 0.2 + i * 0.12 }}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-cream/15 px-6 py-5 transition hover:border-transparent hover:bg-cream hover:text-ink"
                >
                  <span>
                    <span className="block font-display text-2xl font-extrabold">{s.label}</span>
                    <span className="block font-mono text-xs opacity-60">{s.handle}</span>
                  </span>
                  <ArrowUpRight className="transition group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                </a>
              </motion.li>
            ))}
            <li className="px-2 pt-2 text-sm text-cream/50">Professional messages: LinkedIn is the fastest way to reach me.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
