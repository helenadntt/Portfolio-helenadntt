"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { destinationHref, MODE_BY_ID, type Destination } from "@/lib/modes";
import { useLang } from "./LangProvider";

type Ctx = { goTo: (dest: Destination, hash?: string) => void };
const TransitionContext = createContext<Ctx>({ goTo: () => {} });

export function useModeTransition() {
  return useContext(TransitionContext);
}

const IN_MS = 520;
const HOLD_MS = 420;

export default function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const [active, setActive] = useState<Destination | null>(null);
  const timers = useRef<number[]>([]);

  const goTo = useCallback(
    (dest: Destination, hash?: string) => {
      const base = destinationHref(dest, lang);
      const href = base + (hash ? `#${hash}` : "");
      if (base === pathname) {
        if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        return;
      }
      if (reduce) {
        router.push(href);
        return;
      }
      timers.current.forEach(clearTimeout);
      router.prefetch(base);
      setActive(dest);
      timers.current = [
        window.setTimeout(() => router.push(href), IN_MS),
        window.setTimeout(() => setActive(null), IN_MS + HOLD_MS),
      ];
    },
    [lang, pathname, reduce, router],
  );

  return (
    <TransitionContext.Provider value={{ goTo }}>
      {children}
      <AnimatePresence>{active && <Overlay key={active} dest={active} />}</AnimatePresence>
    </TransitionContext.Provider>
  );
}

/* ------------------------------------------------------------------ */
/* One transition per destination personality                          */
/* ------------------------------------------------------------------ */

function Overlay({ dest }: { dest: Destination }) {
  const { t } = useLang();
  const label =
    dest === "home"
      ? t("CAREER SELECT", "ESCOLHA DE CARREIRA")
      : dest === "all-access"
        ? "ALL ACCESS"
        : dest === "contact"
          ? t("OPENING CHANNEL", "ABRINDO CANAL")
          : dest === "cv"
            ? "CV"
            : MODE_BY_ID[dest].name.toUpperCase();

  return (
    <motion.div
      className="fixed inset-0 z-[90] overflow-hidden"
      role="status"
      aria-live="polite"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
    >
      <span className="sr-only">
        {t("Loading", "Carregando")} {label}
      </span>
      {dest === "tech" && <TechOverlay />}
      {dest === "model" && <ModelOverlay />}
      {dest === "athlete" && <AthleteOverlay label={t("NOW ENTERING", "ENTRANDO EM")} />}
      {dest === "leader" && <LeaderOverlay />}
      {(dest === "home" || dest === "all-access" || dest === "contact" || dest === "cv") && <DefaultOverlay label={label} />}
    </motion.div>
  );
}

function TechOverlay() {
  const lines = ["> switch --career tech", "mounting /dev/lab ...", "compiling curiosity ...", "TECH_MODE ready_"];
  return (
    <motion.div
      className="flex h-full w-full flex-col justify-center bg-ink px-8 font-mono text-sm text-lavender md:px-24 md:text-lg"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      {lines.map((l, i) => (
        <motion.p
          key={l}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.08 + i * 0.09 }}
        >
          {l}
        </motion.p>
      ))}
    </motion.div>
  );
}

function ModelOverlay() {
  return (
    <div className="relative h-full w-full">
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-ink"
        initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: [0.7, 0, 0.3, 1] }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: [0.7, 0, 0.3, 1] }}
      />
      <motion.div
        className="absolute inset-0 bg-cream"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0] }}
        transition={{ delay: 0.36, duration: 0.3 }}
      />
      <motion.p
        className="absolute inset-0 grid place-items-center font-display text-5xl font-extrabold tracking-tight text-cream md:text-8xl"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
      >
        MODEL MODE
      </motion.p>
    </div>
  );
}

function AthleteOverlay({ label }: { label: string }) {
  return (
    <motion.div
      className="relative h-full w-full bg-orange"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <motion.div
        className="absolute h-16 w-16 rounded-full border-4 border-ink bg-cream"
        initial={{ left: "-10%", top: "70%" }}
        animate={{ left: ["-10%", "25%", "50%", "75%", "110%"], top: ["70%", "20%", "65%", "25%", "60%"] }}
        transition={{ duration: 0.9, ease: "linear" }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <div className="rounded-xl border-4 border-ink bg-ink px-8 py-4 font-mono text-cream">
          <p className="text-xs tracking-[0.4em] text-orange">{label}</p>
          <p className="font-display text-4xl font-extrabold md:text-6xl">ATHLETE · 03</p>
        </div>
      </div>
    </motion.div>
  );
}

const NET = [
  [20, 30],
  [45, 18],
  [70, 32],
  [30, 65],
  [55, 55],
  [80, 70],
  [50, 85],
];
const NET_EDGES = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [2, 5],
  [3, 4],
  [4, 5],
  [3, 6],
  [4, 6],
  [5, 6],
];

function LeaderOverlay() {
  return (
    <motion.div
      className="relative h-full w-full bg-plum"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {NET_EDGES.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={NET[a][0]}
            y1={NET[a][1]}
            x2={NET[b][0]}
            y2={NET[b][1]}
            stroke="#C66B4E"
            strokeWidth={0.4}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
          />
        ))}
      </svg>
      {NET.map(([x, y], i) => (
        <motion.span
          key={i}
          className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream"
          style={{ left: `${x}%`, top: `${y}%` }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.05 }}
        />
      ))}
      <p className="absolute inset-0 grid place-items-center font-display text-4xl font-extrabold text-cream md:text-7xl">
        LEADER MODE
      </p>
    </motion.div>
  );
}

function DefaultOverlay({ label }: { label: string }) {
  return (
    <motion.div
      className="grid h-full w-full place-items-center bg-gradient-to-br from-plum via-ink to-terracotta"
      initial={{ clipPath: "circle(0% at 50% 50%)" }}
      animate={{ clipPath: "circle(150% at 50% 50%)" }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      <div className="text-center">
        <p className="font-mono text-xs tracking-[0.5em] text-lavender">HELENA.EXE</p>
        <p className="mt-3 font-display text-4xl font-extrabold text-cream md:text-6xl">{label}</p>
      </div>
    </motion.div>
  );
}
