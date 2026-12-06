"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { openRally, unlock } from "@/lib/store";
import { useLang } from "./LangProvider";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

let consoleShown = false;

/** Global hidden interactions: Konami code + a message for curious developers. */
export default function EasterEggs() {
  const [cheat, setCheat] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    if (consoleShown) return;
    consoleShown = true;
    console.log(
      "%cHELENA.EXE",
      "font: 800 32px system-ui; color: #C66B4E; text-shadow: 2px 2px 0 #452B48;",
    );
    console.log(
      "%cOh hi, fellow inspector 👀\nIf you're reading this, we'd probably get along.\nNo minified secrets here — just curiosity, a canvas game and too much coffee.\n\nTry the terminal in Tech Mode (type `help`), or…\n↑ ↑ ↓ ↓ ← → ← → B A\n\nLet's build something: linkedin.com/in/helenadntt",
      "font: 13px ui-monospace, monospace; color: #A98BCB; line-height: 1.6;",
    );
  }, []);

  useEffect(() => {
    let pos = 0;
    function onKey(e: KeyboardEvent) {
      const target = e.target;
      if (target instanceof Element && target.closest("input, textarea, [contenteditable='true']")) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        unlock("cheat-code");
        setCheat(true);
        window.setTimeout(() => setCheat(false), 3200);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {cheat && (
        <motion.div
          className="fixed inset-0 z-[85] grid place-items-center bg-ink/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="alertdialog"
          aria-label={t("Cheat code accepted", "Código secreto aceito")}
        >
          <motion.div
            initial={{ scale: 0.4, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className="mx-4 max-w-md rounded-3xl border-4 border-lavender bg-plum p-8 text-center shadow-[0_0_80px_rgb(169_139_203/0.6)]"
          >
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-lavender">{t("Cheat code accepted", "Código secreto aceito")}</p>
            <p className="mt-3 font-display text-4xl font-extrabold">{t("+∞ CURIOSITY", "+∞ CURIOSIDADE")}</p>
            <p className="mt-3 text-sm text-cream/75">
              {t("You clearly grew up with a controller in hand. Bonus level unlocked:", "Dá para ver que você cresceu com um controle na mão. Fase bônus desbloqueada:")}
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => {
                setCheat(false);
                openRally();
              }}
              className="mt-6 rounded-full bg-cream px-6 py-3 font-bold text-ink hover:bg-orange"
            >
              {t("Enter Rally Mode →", "Entrar no Rally Mode →")}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
