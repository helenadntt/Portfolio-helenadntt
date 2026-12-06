"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LANG, type Lang, tr, tx, type Txt } from "@/lib/i18n";

const LangContext = createContext<Lang>(DEFAULT_LANG);

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Current language + helpers for client components. */
export function useLang() {
  const lang = useContext(LangContext);
  return {
    lang,
    t: (en: string, pt: string) => tr(lang, en, pt),
    x: (v: Txt) => tx(lang, v),
  };
}
