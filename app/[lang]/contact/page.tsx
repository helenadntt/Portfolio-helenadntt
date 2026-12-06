import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactSection from "@/components/experience/ContactSection";
import { ModeFooter, VisitTracker } from "@/components/experience/ModeShell";
import { hasLocale, tr } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(
    lang,
    "/contact",
    tr(lang, "Contact — Connection established", "Contato — Conexão estabelecida"),
    tr(lang, "Get in touch with Helena Trombetta on LinkedIn, GitHub or Instagram.", "Fale com Helena Trombetta pelo LinkedIn, GitHub ou Instagram."),
  );
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <>
      <VisitTracker section="contact" />
      <main id="main">
        <ContactSection />
      </main>
      <ModeFooter />
    </>
  );
}
