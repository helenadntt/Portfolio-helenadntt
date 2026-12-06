import type { Metadata } from "next";
import ContactSection from "@/components/experience/ContactSection";
import { ModeFooter, VisitTracker } from "@/components/experience/ModeShell";

export const metadata: Metadata = {
  title: "Contact — Connection established",
  description: "Get in touch with Helena Trombetta on LinkedIn, GitHub or Instagram.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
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
