import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Syne } from "next/font/google";
import AchievementToasts from "@/components/experience/AchievementToasts";
import CursorGlow from "@/components/experience/CursorGlow";
import EasterEggs from "@/components/experience/EasterEggs";
import GlobalNav from "@/components/experience/GlobalNav";
import RallyModal from "@/components/experience/RallyModal";
import TransitionProvider from "@/components/experience/TransitionProvider";
import "./globals.css";

const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["600", "700", "800"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const SITE = "https://helenadntt.vercel.app";
const DESCRIPTION =
  "HELENA.EXE — the interactive portfolio of Helena Trombetta: Computer Science student at UNIESP, software development intern, AWS Student Builder Group leader, futevôlei player and model. Choose your career mode.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "HELENA.EXE — Helena Trombetta",
    template: "%s · HELENA.EXE",
  },
  description: DESCRIPTION,
  keywords: ["Helena Trombetta", "helenadntt", "portfolio", "Computer Science", "UNIESP", "developer", "futevôlei", "AWS Student Builder Group"],
  authors: [{ name: "Helena Trombetta", url: SITE }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "HELENA.EXE",
    title: "HELENA.EXE — A human interface. Multiple dimensions. One curious mind.",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "HELENA.EXE — Helena Trombetta",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#1b1716",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${syne.variable} ${manrope.variable} ${jetbrains.variable} antialiased`}>
      <body className="grain min-h-screen overflow-x-hidden">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <TransitionProvider>
          <CursorGlow />
          <GlobalNav />
          {children}
          <RallyModal />
          <AchievementToasts />
          <EasterEggs />
        </TransitionProvider>
      </body>
    </html>
  );
}
