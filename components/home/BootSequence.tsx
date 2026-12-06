"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useLang } from "@/components/experience/LangProvider";

const LINES = ["Loading personality...", "Loading creativity...", "Loading ambition...", "Loading curiosity...", "System ready."];
const SEEN_KEY = "helena.exe:booted";
const noop = () => () => {};

/** Fast, skippable, once-per-session system initialization. */
export default function BootSequence() {
  // Decide on the client only: show if not seen in this session and motion is OK.
  const shouldBoot = useSyncExternalStore(
    noop,
    () => {
      try {
        return !sessionStorage.getItem(SEEN_KEY) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      } catch {
        return false;
      }
    },
    () => false,
  );
  const { t } = useLang();
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0);
  const visible = shouldBoot && !done;

  useEffect(() => {
    if (!visible) return;
    const finish = () => {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
      setDone(true);
    };
    const timers = LINES.map((_, i) => window.setTimeout(() => setStep(i + 1), 180 + i * 230));
    timers.push(window.setTimeout(finish, 180 + LINES.length * 230 + 350));
    const skip = () => finish();
    window.addEventListener("keydown", skip);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[99] flex cursor-pointer items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.5, ease: [0.7, 0, 0.3, 1] } }}
          onClick={() => {
            try {
              sessionStorage.setItem(SEEN_KEY, "1");
            } catch {
              /* ignore */
            }
            setDone(true);
          }}
          role="status"
          aria-label={t("Starting HELENA.EXE", "Iniciando HELENA.EXE")}
        >
          <div className="w-[min(88vw,480px)] font-mono">
            <p className="font-display text-5xl font-extrabold tracking-tight text-cream md:text-6xl">
              HELENA<span className="text-terracotta">.EXE</span>
            </p>
            <div className="mt-6 h-1 overflow-hidden rounded-full bg-cream/10">
              <motion.div
                className="h-full bg-gradient-to-r from-terracotta via-orange to-lavender"
                animate={{ width: `${(step / LINES.length) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <ul className="mt-6 space-y-1 text-sm">
              {LINES.slice(0, step).map((l, i) => (
                <motion.li
                  key={l}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={i === LINES.length - 1 ? "text-lavender" : "text-cream/70"}
                >
                  <span className="text-terracotta">›</span> {l}
                  {i < LINES.length - 1 && <span className="float-right text-cream/40">OK</span>}
                </motion.li>
              ))}
            </ul>
            <p className="mt-10 text-[11px] uppercase tracking-[0.3em] text-cream/35">{t("Click or press any key to skip", "Clique ou aperte qualquer tecla para pular")}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
