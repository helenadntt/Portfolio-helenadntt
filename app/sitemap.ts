import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { SITE } from "@/lib/seo";

const PATHS = ["", "/tech", "/model", "/athlete", "/leader", "/all-access", "/contact", "/cv"];

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.flatMap((lang) =>
    PATHS.map((path) => ({
      url: `${SITE}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: { languages: { en: `${SITE}/en${path}`, "pt-BR": `${SITE}/pt${path}` } },
    })),
  );
}
