import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Syne } from "next/font/google";
import { notFound } from "next/navigation";
import AchievementToasts from "@/components/experience/AchievementToasts";
import CursorGlow from "@/components/experience/CursorGlow";
import EasterEggs from "@/components/experience/EasterEggs";
import GlobalNav from "@/components/experience/GlobalNav";
import { LangProvider } from "@/components/experience/LangProvider";
import RallyModal from "@/components/experience/RallyModal";
import TransitionProvider from "@/components/experience/TransitionProvider";
import { hasLocale, HTML_LANG, LOCALES, tr } from "@/lib/i18n";
import { pageMeta, SITE } from "@/lib/seo";
import "../globals.css";

const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["600", "700", "800"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const description = tr(
    lang,
    "HELENA.EXE — the interactive portfolio of Helena Trombetta: Computer Science student at UNIESP, software development intern, AWS Student Builder Group leader, futevôlei player and model. Choose your career mode.",
    "HELENA.EXE — o portfólio interativo de Helena Trombetta: estudante de Ciência da Computação na UNIESP, estagiária de desenvolvimento, líder do AWS Student Builder Group, atleta de futevôlei e modelo. Escolha seu modo de carreira.",
  );
  return {
    metadataBase: new URL(SITE),
    title: { default: "HELENA.EXE — Helena Trombetta", template: "%s · HELENA.EXE" },
    keywords: ["Helena Trombetta", "helenadntt", "portfolio", "Computer Science", "Ciência da Computação", "UNIESP", "developer", "futevôlei", "AWS Student Builder Group"],
    authors: [{ name: "Helena Trombetta", url: SITE }],
    ...pageMeta(lang, "", undefined, description),
  };
}

export const viewport: Viewport = {
  themeColor: "#1b1716",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={HTML_LANG[lang]} className={`${syne.variable} ${manrope.variable} ${jetbrains.variable} antialiased`}>
      <body className="grain min-h-screen overflow-x-hidden">
        <a href="#main" className="skip-link">
          {tr(lang, "Skip to content", "Pular para o conteúdo")}
        </a>
        <LangProvider lang={lang}>
          <TransitionProvider>
            <CursorGlow />
            <GlobalNav />
            {children}
            <RallyModal />
            <AchievementToasts />
            <EasterEggs />
          </TransitionProvider>
        </LangProvider>
      </body>
    </html>
  );
}
