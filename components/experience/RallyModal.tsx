"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import RallyGame from "@/components/athlete/RallyGame";
import { closeRally, useExperience } from "@/lib/store";
import { useLang } from "./LangProvider";

export default function RallyModal() {
  const { rallyOpen } = useExperience();
  const { t } = useLang();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rallyOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeRally();
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button, [tabindex='0']");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [rallyOpen]);

  return (
    <AnimatePresence>
      {rallyOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-ink/80 p-3 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeRally();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="rally-title"
            className="relative w-full max-w-[440px]"
            initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="mb-2 flex items-center justify-between px-2">
              <h2 id="rally-title" className="font-display text-xl font-extrabold">
                RALLY <span className="text-orange">MODE</span>
              </h2>
              <button
                type="button"
                onClick={closeRally}
                aria-label={t("Close Rally Mode", "Fechar o Rally Mode")}
                className="grid h-9 w-9 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>
            <RallyGame autoFocus />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
