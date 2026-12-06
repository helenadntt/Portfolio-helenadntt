"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FileText, Globe, Grid2x2, Repeat2, Send, Trophy, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { LANG_COOKIE, swapLang, type Lang } from "@/lib/i18n";
import { destinationFromPath, MODE_BY_ID, MODES } from "@/lib/modes";
import { useExperience } from "@/lib/store";
import AchievementsPanel from "./AchievementsPanel";
import { useLang } from "./LangProvider";
import ModeLink from "./ModeLink";

/** Link to the same page in the other language; remembers the choice in a cookie. */
function LangSwitch({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const { lang, t } = useLang();
  const other: Lang = lang === "en" ? "pt" : "en";
  return (
    <a
      href={swapLang(pathname, other)}
      hrefLang={other === "pt" ? "pt-BR" : "en"}
      onClick={(e) => {
        document.cookie = `${LANG_COOKIE}=${other}; path=/; max-age=31536000; samesite=lax`;
        e.currentTarget.href = swapLang(pathname, other) + window.location.hash;
      }}
      aria-label={t("Ver em português", "View in English")}
      className={`items-center gap-1.5 rounded-full border border-cream/15 px-2.5 py-2 font-mono text-[11px] font-bold uppercase text-cream/80 transition hover:border-lavender hover:text-lavender ${className}`}
    >
      <Globe size={13} aria-hidden />
      <span>{lang === "en" ? "EN" : "PT"}</span>
      <span className="text-cream/35">/</span>
      <span className="text-cream/45">{other.toUpperCase()}</span>
    </a>
  );
}

export default function GlobalNav() {
  const pathname = usePathname();
  const { t, x } = useLang();
  const dest = destinationFromPath(pathname);
  const { unlocked } = useExperience();
  const [panel, setPanel] = useState<"switch" | "profile" | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const modeLabel =
    dest === "home"
      ? t("Career select", "Escolha de carreira")
      : dest === "all-access"
        ? "All Access"
        : dest === "contact"
          ? t("Contact", "Contato")
          : dest === "cv"
            ? "CV"
            : MODE_BY_ID[dest].name;
  const modeColor = dest in MODE_BY_ID ? MODE_BY_ID[dest as keyof typeof MODE_BY_ID].accent : "#A98BCB";

  // Close panels with Escape or click outside
  useEffect(() => {
    if (!panel) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setPanel(null);
    }
    function onClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setPanel(null);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [panel]);

  const close = () => setPanel(null);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4 print:hidden">
      <div ref={panelRef} className="relative mx-auto max-w-7xl">
        <nav
          aria-label={t("Main", "Principal")}
          className="glass flex items-center justify-between gap-2 rounded-full py-2 pl-3 pr-2 sm:pl-4 shadow-[0_10px_40px_rgb(0_0_0/0.35)]"
        >
          <ModeLink to="home" className="group flex items-center gap-2 font-display text-lg font-extrabold tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-terracotta text-xs text-cream transition group-hover:rotate-12">
              H
            </span>
            <span className="text-base sm:text-lg">
              HELENA<span className="text-terracotta">.EXE</span>
            </span>
          </ModeLink>

          <div
            className="hidden items-center gap-2 rounded-full border border-cream/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-cream/70 md:flex"
            aria-live="polite"
          >
            <span className="h-2 w-2 rounded-full" style={{ background: modeColor }} aria-hidden />
            <span className="sr-only">{t("Current mode:", "Modo atual:")}</span>
            {modeLabel}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPanel(panel === "switch" ? null : "switch")}
              aria-expanded={panel === "switch"}
              aria-controls="switch-panel"
              className="flex items-center gap-2 rounded-full bg-cream px-3 py-2 text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-terracotta hover:text-cream md:px-4"
            >
              <Repeat2 size={15} aria-hidden />
              <span className="hidden sm:inline">{t("Switch career", "Trocar carreira")}</span>
              <span className="sm:hidden">{t("Switch", "Trocar")}</span>
            </button>
            <ModeLink
              to="all-access"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-wider text-cream/80 transition hover:text-cream lg:flex"
            >
              <Grid2x2 size={15} aria-hidden /> All Access
            </ModeLink>
            <ModeLink
              to="contact"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-wider text-cream/80 transition hover:text-cream sm:flex"
              aria-label={t("Contact", "Contato")}
            >
              <Send size={15} aria-hidden /> <span className="hidden sm:inline">{t("Contact", "Contato")}</span>
            </ModeLink>
            <LangSwitch className="hidden sm:flex" />
            <button
              type="button"
              onClick={() => setPanel(panel === "profile" ? null : "profile")}
              aria-expanded={panel === "profile"}
              aria-controls="profile-panel"
              aria-label={t(`Your achievements: ${unlocked.length} of ${ACHIEVEMENTS.length} unlocked`, `Suas conquistas: ${unlocked.length} de ${ACHIEVEMENTS.length}`)}
              className="relative grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream transition hover:border-lavender hover:text-lavender"
            >
              <Trophy size={16} aria-hidden />
              {unlocked.length > 0 && (
                <span className="absolute -right-0.5 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-lavender px-1 font-mono text-[10px] font-bold text-ink">
                  {unlocked.length}
                </span>
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {panel === "switch" && (
            <motion.div
              id="switch-panel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass absolute right-0 mt-3 w-full max-w-md rounded-3xl bg-ink/90 p-3 shadow-2xl"
            >
              <div className="flex items-center justify-between px-3 pb-2 pt-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/60">{t("Select your career mode", "Escolha seu modo de carreira")}</p>
                <button type="button" onClick={close} aria-label={t("Close", "Fechar")} className="rounded-full p-1 text-cream/60 hover:text-cream">
                  <X size={16} />
                </button>
              </div>
              <ul className="grid gap-1">
                {MODES.map((m) => (
                  <li key={m.id}>
                    <ModeLink
                      to={m.id}
                      onClick={close}
                      aria-current={dest === m.id ? "page" : undefined}
                      className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5"
                    >
                      <span className="font-mono text-xs text-cream/40">{m.number}</span>
                      <span className="h-8 w-1 rounded-full" style={{ background: m.accent }} aria-hidden />
                      <span className="flex-1">
                        <span className="block font-display text-lg font-bold">{m.name}</span>
                        <span className="block text-xs text-cream/55">{x(m.universe)}</span>
                      </span>
                      {dest === m.id && <span className="font-mono text-[10px] uppercase text-lavender">{t("active", "ativo")}</span>}
                    </ModeLink>
                  </li>
                ))}
                <li className="mt-1 border-t border-cream/10 pt-1">
                  <ModeLink
                    to="all-access"
                    onClick={close}
                    className="flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5"
                  >
                    <Grid2x2 size={18} className="text-lavender" aria-hidden />
                    <span className="flex-1 font-display font-bold">All Access — {t("the complete Helena", "a Helena completa")}</span>
                  </ModeLink>
                </li>
                <li>
                  <ModeLink to="cv" onClick={close} className="flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5">
                    <FileText size={18} className="text-lavender" aria-hidden />
                    <span className="flex-1 font-display font-bold">{t("CV — view & download PDF", "Currículo — ver e baixar PDF")}</span>
                  </ModeLink>
                </li>
                <li>
                  <ModeLink to="contact" onClick={close} className="flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5">
                    <Send size={18} className="text-lavender" aria-hidden />
                    <span className="flex-1 font-display font-bold">{t("Contact — open a channel", "Contato — abrir um canal")}</span>
                  </ModeLink>
                </li>
                <li>
                  <ModeLink to="home" onClick={close} className="flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-cream/5">
                    <Repeat2 size={18} className="text-terracotta" aria-hidden />
                    <span className="flex-1 font-display font-bold">{t("Back to career select", "Voltar à escolha de carreira")}</span>
                  </ModeLink>
                </li>
                <li className="px-3 pb-1 pt-2 sm:hidden">
                  <LangSwitch className="flex w-fit" />
                </li>
              </ul>
            </motion.div>
          )}
          {panel === "profile" && (
            <motion.div
              id="profile-panel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute right-0 mt-3 w-full max-w-md"
            >
              <AchievementsPanel onClose={close} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
