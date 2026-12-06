import type { Metadata } from "next";
import type { Lang } from "./i18n";

export const SITE = "https://helenadntt.vercel.app";

/** Per-page metadata with canonical + hreflang alternates for both languages. */
export function pageMeta(lang: Lang, path: string, title: string | undefined, description: string): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { en: `/en${path}`, "pt-BR": `/pt${path}`, "x-default": `/en${path}` },
    },
    openGraph: {
      type: "website",
      siteName: "HELENA.EXE",
      url: `${SITE}/${lang}${path}`,
      locale: lang === "pt" ? "pt_BR" : "en_US",
      alternateLocale: lang === "pt" ? "en_US" : "pt_BR",
      ...(title ? { title: `${title} · HELENA.EXE` } : {}),
      description,
    },
    twitter: { card: "summary_large_image", description },
  };
}
