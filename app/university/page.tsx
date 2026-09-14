import Link from "next/link";

import UniversityHero from "@/components/university/UniversityHero";
import AcademicStory from "@/components/university/AcademicStory";
import AcademicRoadmap from "@/components/university/AcademicRoadmap";
import AcademicChecklist from "@/components/university/AcademicChecklist";
import TechStack from "@/components/university/TechStack";
import AcademicExperiences from "@/components/university/AcademicExperiences";
import AcademicRecord from "@/components/university/AcademicRecord";
import DegreeStatus from "@/components/university/DegreeStatus";

export default function UniversityPage() {
  return (
    <main className="min-h-screen bg-[#e8d8b8] text-[#24191a]">

      {/* NAVIGATION */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
        
        <Link
          href="/"
          className="font-serif text-xl font-bold text-[#6e0718] transition hover:opacity-60"
        >
          helenantt.
        </Link>

        <Link
          href="/"
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6e0718]/70 transition hover:text-[#6e0718]"
        >
          ← back to diary
        </Link>

      </nav>

      {/* HERO */}
      <UniversityHero />

      {/* STORY */}
      <div className="border-t border-[#6e0718]/10">
        <AcademicStory />
      </div>

      {/* ROADMAP */}
      <div className="border-t border-[#6e0718]/10">
        <AcademicRoadmap />
      </div>

      {/* CHECKLIST */}
      <div className="border-t border-[#6e0718]/10">
        <AcademicChecklist />
      </div>

      {/* TECHNOLOGIES */}
      <div className="border-t border-[#6e0718]/10">
        <TechStack />
      </div>

      {/* EXPERIENCES */}
      <div className="border-t border-[#6e0718]/10">
        <AcademicExperiences />
      </div>

      {/* ACADEMIC RECORD */}
      <div className="border-t border-[#6e0718]/10">
        <AcademicRecord />
      </div>

      {/* DEGREE STATUS */}
      <div className="border-t border-[#6e0718]/10">
        <DegreeStatus />
      </div>

    </main>
  );
}