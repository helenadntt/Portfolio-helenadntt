import Navbar from "@/components/Navbar";
import DiaryHero from "@/components/DiaryHero";
import ProjectCard from "@/components/ProjectCard";
import UniversityPreview from "@/components/university/UniversityPreview";
import About from "@/components/About";
import Contact from "@/components/Contact";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#e8d8b8] text-[#24191a]">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <DiaryHero />

      {/* PROJECTS */}
      <section
        id="projects"
        className="relative overflow-hidden px-6 py-32 md:py-40"
      >
        <div className="mx-auto max-w-6xl">

          {/* HEADER */}
          <div className="relative mb-20 max-w-3xl">

            <span className="absolute -left-8 -top-8 rotate-[-12deg] font-serif text-3xl text-[#9e2635]/50">
              ✎
            </span>

            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
              chapter / project archive
            </p>

            <h2 className="mt-5 font-serif text-5xl font-bold leading-[0.95] tracking-tight text-[#24191a] md:text-8xl">
              Things I&apos;ve
              <br />
              <span className="italic text-[#6e0718]">
                built & broken.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-7 text-[#4a0612]/70">
              Not just finished products.
              <br />
              These are the experiments, ideas, bugs,
              decisions and tiny victories behind them.
            </p>

          </div>

          {/* PROJECT ENTRIES */}
          <div className="grid gap-8 md:grid-cols-2">

            {projects.map((project, index) => (
              <div
                key={project.slug}
                className={index % 2 === 1 ? "md:mt-24" : ""}
              >
                <ProjectCard {...project} />
              </div>
            ))}

          </div>

          {/* ARCHIVE NOTE */}
          <div className="mt-20 flex items-center justify-center">

            <div className="rotate-[-1deg] border border-dashed border-[#6e0718]/30 px-6 py-4 font-serif text-sm italic text-[#6e0718]/60">
              more entries are being written...
            </div>

          </div>

        </div>
      </section>


      {/* UNIVERSITY */}
      <UniversityPreview />
      
      
      {/* ABOUT */}
      <About />

      

      {/* DIARY AI */}
      <section className="px-6 py-24 md:py-32">

        <div className="mx-auto max-w-4xl">

          <div className="rotate-[-1deg] rounded-[1.75rem] border border-[#6e0718]/20 bg-[#f7f0e3] p-8 shadow-[6px_6px_0px_rgba(110,7,24,0.12)] md:p-12">

            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#6e0718]">
              confidential entry
            </p>

            <h2 className="mt-4 font-serif text-4xl font-bold md:text-5xl">
              meet Diary.AI
            </h2>

            <p className="mt-5 max-w-2xl leading-relaxed text-[#4a0612]/70">
              A little AI trained to navigate this diary,
              understand my projects and answer questions
              about what I&apos;ve been building.
            </p>

            <button className="mt-8 rounded-full bg-[#6e0718] px-6 py-3 text-sm text-[#f7f0e3] transition hover:-translate-y-1">
              open Diary.AI ↗
            </button>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <Contact />

      {/* FOOTER */}
      <footer className="border-t border-[#6e0718]/15 px-6 py-8">
        <div className="mx-auto flex max-w-6xl justify-between font-mono text-xs text-[#6e0718]/60">
          <span>helenantt © 2026</span>
          <span>entry saved.</span>
        </div>
      </footer>

    </main>
  );
}