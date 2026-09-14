import AcademicChecklist from "@/components/university/AcademicChecklist";
import AcademicExperiences from "@/components/university/AcademicExperiences";
import AcademicRecord from "@/components/university/AcademicRecord";
import AcademicRoadmap from "@/components/university/AcademicRoadmap";
import AcademicStory from "@/components/university/AcademicStory";
import DegreeStatus from "@/components/university/DegreeStatus";
import TechStack from "@/components/university/TechStack";
import UniversityHero from "@/components/university/UniversityHero";
import Link from "next/link";

export default function UniversityPage() {
  return (
    <main className="min-h-screen bg-[#e8d8b8] text-[#24191a]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
        <Link
          href="/"
          className="font-serif text-xl font-bold text-[#6e0718] transition hover:opacity-60"
        >
          helenantt.
        </Link>

        <Link
          href="/#about"
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6e0718]/70 transition hover:text-[#6e0718]"
        >
          ← back to diary
        </Link>
      </nav>

      <UniversityHero />

      <div className="border-t border-[#6e0718]/10">
        <AcademicStory />
      </div>

      <div className="border-t border-[#6e0718]/10">
        <AcademicRoadmap />
      </div>

      <div className="border-t border-[#6e0718]/10">
        <AcademicChecklist />
      </div>

      <div className="border-t border-[#6e0718]/10">
        <TechStack />
      </div>

      <div className="border-t border-[#6e0718]/10">
        <AcademicExperiences />
      </div>

      <div className="border-t border-[#6e0718]/10">
        <AcademicRecord />
      </div>

      <div className="border-t border-[#6e0718]/10">
        <DegreeStatus />
      </div>
    </main>
  );
}