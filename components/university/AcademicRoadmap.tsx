const semesters = [
  {
    period: "01",
    label: "FIRST PERIOD",
    status: "archived",
    subjects: [
      "Introduction to Programming",
      "Frontend",
    ],
    notes: [
      "Monitor — Introduction to Programming",
      "Monitor — Frontend",
      "Class Representative",
    ],
  },
  {
    period: "02",
    label: "SECOND PERIOD",
    status: "archived",
    subjects: [
      "Object-Oriented Programming — Java",
      "Data Structures — Python",
    ],
    notes: [],
  },
  {
    period: "03",
    label: "THIRD PERIOD / NOW",
    status: "in progress",
    subjects: [
      "APS",
      "Project",
      "Backend — Spring",
      "Calculus I",
      "Advanced Databases",
    ],
    notes: [],
  },
];

export default function AcademicRoadmap() {
  return (
    <section className="relative overflow-hidden px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
            chapter / academic roadmap
          </p>

          <h2 className="mt-5 font-serif text-5xl font-bold leading-[0.95] tracking-tight text-[#24191a] md:text-8xl">
            Pages I&apos;ve
            <br />
            <span className="italic text-[#6e0718]">
              already written.
            </span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-7 text-[#4a0612]/65">
            A semester-by-semester archive of the subjects,
            responsibilities and little milestones that shaped the
            journey so far.
          </p>
        </div>

        <div className="mt-20 space-y-8">
          {semesters.map((semester, index) => (
            <div
              key={semester.period}
              className={`relative grid gap-8 md:grid-cols-[150px_1fr] ${
                index === 2 ? "md:translate-x-8" : ""
              }`}
            >
              <div className="pt-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6e0718]/50">
                  semester
                </p>

                <p className="mt-1 font-serif text-5xl font-bold text-[#6e0718]">
                  {semester.period}
                </p>

                <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                  {semester.status}
                </p>
              </div>

              <div
                className={`rounded-[2rem] border border-[#6e0718]/15 bg-[#f7f0e3] p-7 shadow-[6px_6px_0px_rgba(110,7,24,0.07)] ${
                  index === 0
                    ? "rotate-[-0.5deg]"
                    : index === 1
                      ? "rotate-[0.5deg]"
                      : "rotate-[-0.7deg]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#6e0718]/10 pb-5">
                  <h3 className="font-serif text-2xl font-bold text-[#24191a] md:text-3xl">
                    {semester.label}
                  </h3>

                  {semester.status === "in progress" && (
                    <span className="rounded-full border border-[#6e0718]/20 bg-[#e8d8b8]/50 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-[#6e0718]">
                      writing now
                    </span>
                  )}
                </div>

                <div className="mt-6 grid gap-3">
                  {semester.subjects.map((subject) => (
                    <div
                      key={subject}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-1 font-mono text-xs text-[#6e0718]">
                        {semester.status === "in progress" ? "◉" : "✓"}
                      </span>

                      <span className="font-serif text-lg text-[#4a0612]/80">
                        {subject}
                      </span>
                    </div>
                  ))}
                </div>

                {semester.notes.length > 0 && (
                  <div className="mt-7 border-t border-[#6e0718]/10 pt-5">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                      side notes
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {semester.notes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full bg-[#e8d8b8]/50 px-3 py-2 font-mono text-[9px] text-[#6e0718]/70"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}