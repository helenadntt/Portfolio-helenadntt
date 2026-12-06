"use client";

import { ArrowLeft, Download, Printer } from "lucide-react";
import { useLang } from "@/components/experience/LangProvider";
import ModeLink from "@/components/experience/ModeLink";
import { CV_PDF } from "@/lib/cv";

export default function CvActions() {
  const { lang, t } = useLang();
  const pdf = CV_PDF[lang];

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
      <ModeLink
        to="home"
        className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cream/80 transition hover:border-cream/50 hover:text-cream"
      >
        <ArrowLeft size={14} aria-hidden />
        {t("Back to portfolio", "Voltar ao portfólio")}
      </ModeLink>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cream/80 transition hover:border-lavender hover:text-lavender"
        >
          <Printer size={14} aria-hidden />
          {t("Print", "Imprimir")}
        </button>
        <a
          href={pdf.href}
          download={pdf.filename}
          className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2 text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-terracotta hover:text-cream"
        >
          <Download size={14} aria-hidden />
          {t("Download PDF", "Baixar PDF")}
        </a>
      </div>
    </div>
  );
}
