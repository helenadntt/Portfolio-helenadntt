const experiences = [
  {
    number: "01",
    type: "MONITOR",
    title: "Frontend",
    meta: "2025.2 · 120h",
    description:
      "Monitoria da Unidade Curricular Tecnologias para Front-End.",
  },
  {
    number: "02",
    type: "MONITOR",
    title: "Introduction to Programming",
    meta: "2026.1 · 120h",
    description:
      "Monitoria da Unidade Curricular Introdução à Programação.",
  },
  {
    number: "03",
    type: "ACADEMIC EVENT",
    title: "INOVA UNIESP",
    meta: "2025 · 30h",
    description:
      "Workshop de Prompt Engineering e Data Analytics com Python.",
  },
  {
    number: "04",
    type: "CLASS REPRESENTATIVE",
    title: "Still here.",
    meta: "FIRST SEMESTER → 2029",
    description:
      "A role I took on in my first semester and intend to carry until the end of the degree.",
  },
];

export default function AcademicExperiences() {
  return (
    <section className="relative overflow-hidden px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-end justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
              archive / experiences
            </p>

            <h2 className="mt-5 font-serif text-5xl font-bold leading-[0.95] text-[#24191a] md:text-7xl">
              Things I
              <br />
              <span className="italic text-[#6e0718]">
                took part in.
              </span>
            </h2>
          </div>

          <span className="hidden rotate-6 font-serif text-sm italic text-[#6e0718]/50 md:block">
            documented.
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((experience, index) => (
            <article
              key={experience.number}
              className={`rounded-[1.75rem] border border-[#6e0718]/15 bg-[#f7f0e3] p-7 shadow-[5px_5px_0px_rgba(110,7,24,0.07)] ${
                index % 2 === 0
                  ? "rotate-[-1deg]"
                  : "rotate-[1deg] md:translate-y-8"
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-[#6e0718]/40">
                  {experience.number}
                </span>

                <span className="rounded-full bg-[#e8d8b8]/60 px-3 py-1 font-mono text-[8px] uppercase tracking-widest text-[#6e0718]/65">
                  {experience.type}
                </span>
              </div>

              <h3 className="mt-12 font-serif text-3xl font-bold text-[#24191a]">
                {experience.title}
              </h3>

              <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/50">
                {experience.meta}
              </p>

              <p className="mt-6 text-sm leading-7 text-[#4a0612]/65">
                {experience.description}
              </p>
            </article>
          ))}
        </div>

        {/* Recommendation note */}
        <div className="mt-24 max-w-3xl rotate-[-1deg] border-l-4 border-[#6e0718] bg-[#e8d8b8]/45 p-7 md:p-9">
          <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#6e0718]/50">
            a note someone left in the margins
          </p>

          <p className="mt-5 font-serif text-xl italic leading-8 text-[#4a0612] md:text-2xl">
            &quot;Helena possui sólida experiência em HTML, CSS e
            JavaScript, destacando-se pelo domínio técnico e pela
            capacidade de resolver problemas com autonomia.&quot;
          </p>

          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/55">
              professor · Tecnologia para Front-End
            </p>

            <span className="font-serif text-sm italic text-[#6e0718]/55">
              recommendation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}