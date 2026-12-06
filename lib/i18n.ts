export const LOCALES = ["en", "pt"] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = "en";
export const LANG_COOKIE = "helena.exe:lang";

export function hasLocale(v: string): v is Lang {
  return (LOCALES as readonly string[]).includes(v);
}

/** A string in both languages. Proper nouns can stay a plain string. */
export type Txt = string | { en: string; pt: string };

export function L(en: string, pt: string): { en: string; pt: string } {
  return { en, pt };
}

export function tx(lang: Lang, v: Txt): string {
  return typeof v === "string" ? v : v[lang];
}

/** Inline translation: tr(lang, "Hello", "Olá"). */
export function tr(lang: Lang, en: string, pt: string): string {
  return lang === "pt" ? pt : en;
}

/** Path for the other language, keeping the rest of the URL. */
export function swapLang(pathname: string, to: Lang): string {
  const parts = pathname.split("/");
  if (hasLocale(parts[1] ?? "")) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}

export const HTML_LANG: Record<Lang, string> = { en: "en", pt: "pt-BR" };
