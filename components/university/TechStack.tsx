const technologies = [
  {
    name: "Python",
    note: "logic · data structures",
    size: "large",
  },
  {
    name: "Java",
    note: "object-oriented programming",
    size: "medium",
  },
  {
    name: "JavaScript",
    note: "frontend",
    size: "large",
  },
  {
    name: "HTML",
    note: "web foundations",
    size: "small",
  },
  {
    name: "CSS",
    note: "interfaces",
    size: "small",
  },
  {
    name: "SQL",
    note: "databases",
    size: "medium",
  },
  {
    name: "Spring",
    note: "backend",
    size: "large",
  },
  {
    name: "Next.js",
    note: "web applications",
    size: "medium",
  },
];

export default function TechStack() {
  return (
    <section className="relative overflow-hidden px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 md:grid-cols-[0.7fr_1.3fr] md:items-start">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
              lab / toolbox
            </p>

            <h2 className="mt-5 font-serif text-5xl font-bold leading-[0.95] text-[#24191a] md:text-7xl">
              Things I
              <br />
              <span className="italic text-[#6e0718]">
                learned to use.
              </span>
            </h2>

            <p className="mt-7 max-w-sm text-sm leading-7 text-[#4a0612]/60">
              Technologies that became part of the journey through
              classes, projects, experiments and the inevitable
              debugging sessions.
            </p>

            <div className="mt-10 rotate-[-2deg] border-l-2 border-[#6e0718]/20 pl-4">
              <p className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                note
              </p>
              <p className="mt-2 font-serif text-sm italic text-[#6e0718]/65">
                still adding tools to the box.
              </p>
            </div>
          </div>

          <div className="relative min-h-[430px]">
            {technologies.map((tech, index) => {
              const positions = [
                "left-0 top-4",
                "right-8 top-0",
                "left-20 top-32",
                "right-28 top-40",
                "left-0 top-64",
                "right-0 top-72",
                "left-36 top-96",
                "right-24 top-112",
              ];

              const rotations = [
                "rotate-[-3deg]",
                "rotate-[2deg]",
                "rotate-[1deg]",
                "rotate-[-2deg]",
                "rotate-[3deg]",
                "rotate-[-1deg]",
                "rotate-[-2deg]",
                "rotate-[2deg]",
              ];

              const sizes = {
                large: "px-7 py-5",
                medium: "px-6 py-4",
                small: "px-5 py-3",
              };

              return (
                <div
                  key={tech.name}
                  className={`absolute ${positions[index]} ${rotations[index]} ${sizes[tech.size as keyof typeof sizes]} rounded-2xl border border-[#6e0718]/15 bg-[#f7f0e3] shadow-[5px_5px_0px_rgba(110,7,24,0.07)]`}
                >
                  <p className="font-mono text-lg font-bold text-[#6e0718]">
                    {tech.name}
                  </p>

                  <p className="mt-1 font-serif text-xs italic text-[#4a0612]/55">
                    {tech.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}