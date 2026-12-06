"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useLang } from "@/components/experience/LangProvider";
import { MODEL_PHOTOS, type Photo } from "@/lib/photos";
import { unlock } from "@/lib/store";

export default function ModelGallery() {
  const { t, x } = useLang();
  const [set, setSet] = useState<"All" | Photo["set"]>("All");
  const [index, setIndex] = useState<number | null>(null);
  const photos = MODEL_PHOTOS.filter((p) => set === "All" || p.set === set);

  const setLabel = (s: "All" | Photo["set"]) => (s === "All" ? t("All", "Todas") : s === "Studio" ? t("Studio", "Estúdio") : s);

  const open = (i: number) => {
    setIndex(i);
    unlock("art-director");
  };
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (index === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, step]);

  const current = index !== null ? photos[index] : null;

  return (
    <div>
      <div role="toolbar" aria-label={t("Filter photos", "Filtrar fotos")} className="flex flex-wrap gap-2">
        {(["All", "Studio", "Editorial"] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={set === s}
            onClick={() => setSet(s)}
            className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${set === s ? "bg-cream text-ink" : "border border-cream/20 text-cream/70 hover:text-cream"}`}
          >
            {setLabel(s)}
          </button>
        ))}
      </div>

      <ul className="mt-8 columns-2 gap-3 md:columns-3 lg:columns-4 [&>li]:mb-3">
        {photos.map((p, i) => {
          const alt = x(p.alt);
          return (
            <li key={p.src} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden rounded-2xl"
                aria-label={t(`Open photo: ${alt}`, `Abrir foto: ${alt}`)}
              >
                <Image
                  src={p.src}
                  alt={alt}
                  width={p.w}
                  height={p.h}
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="h-auto w-full transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-cream opacity-0 transition group-hover:opacity-100">
                  {setLabel(p.set)} · frame {p.frame}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {current && index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(`Photo ${index + 1} of ${photos.length}`, `Foto ${index + 1} de ${photos.length}`)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && setIndex(null)}
          >
            <motion.div
              key={current.src}
              initial={{ clipPath: "inset(50% 0 50% 0)" }}
              animate={{ clipPath: "inset(0% 0 0% 0)" }}
              transition={{ duration: 0.45, ease: [0.7, 0, 0.3, 1] }}
              className="relative h-[82vh] w-full max-w-5xl"
            >
              <Image src={current.src} alt={x(current.alt)} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <p className="absolute bottom-5 left-1/2 w-[90vw] -translate-x-1/2 text-center font-mono text-xs text-cream/70">
              {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")} — {x(current.alt)}
            </p>
            <button type="button" autoFocus onClick={() => setIndex(null)} aria-label={t("Close", "Fechar")} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream/10 hover:bg-cream hover:text-ink">
              <X />
            </button>
            <button type="button" onClick={() => step(-1)} aria-label={t("Previous photo", "Foto anterior")} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 hover:bg-cream hover:text-ink">
              <ChevronLeft />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t("Next photo", "Próxima foto")} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 hover:bg-cream hover:text-ink">
              <ChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
