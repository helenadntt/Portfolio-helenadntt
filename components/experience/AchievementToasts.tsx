"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ACHIEVEMENT_BY_ID } from "@/lib/achievements";
import { dismissToast, useExperience } from "@/lib/store";
import { useLang } from "./LangProvider";

export default function AchievementToasts() {
  const { toasts } = useExperience();
  const { t, x } = useLang();
  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-[95] flex w-[min(92vw,380px)] -translate-x-1/2 flex-col gap-2" aria-live="polite" role="status">
      <AnimatePresence>
        {toasts.map((toast) => {
          const a = ACHIEVEMENT_BY_ID[toast.id];
          return (
            <motion.button
              type="button"
              key={toast.key}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              onClick={() => dismissToast(toast.key)}
              className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-lavender/40 bg-ink/95 p-3 text-left shadow-[0_0_40px_rgb(169_139_203/0.35)]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-lavender to-terracotta text-ink">
                <Sparkles size={18} aria-hidden />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-lavender">{t("Achievement unlocked", "Conquista desbloqueada")}</span>
                <span className="block font-display text-lg font-bold leading-tight">{a.title}</span>
                <span className="block text-xs text-cream/60">{x(a.description)}</span>
              </span>
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
