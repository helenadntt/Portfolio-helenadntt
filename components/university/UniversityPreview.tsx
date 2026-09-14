import Link from "next/link";

export default function UniversityPreview() {
  return (
    <section
      id="university"
      className="relative overflow-hidden px-6 py-32 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1fr_0.8fr] md:items-center">

          {/* TEXT */}
          <div className="relative">
            <span className="absolute -left-4 -top-8 rotate-[-12deg] font-serif text-3xl text-[#9e2635]/40">
              ✎
            </span>

            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
              chapter / university
            </p>

            <h2 className="mt-5 font-serif text-5xl font-bold leading-[0.92] tracking-tight text-[#24191a] md:text-8xl">
              I knew where
              <br />
              <span className="italic text-[#6e0718]">
                I was stepping.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-7 text-[#4a0612]/70">
              A page about the academic journey behind the code:
              subjects, technologies, monitorias, responsibilities,
              experiments and everything that is still in progress.
            </p>

            <Link
              href="/university"
              className="group mt-9 inline-flex items-center gap-3 border-b border-[#6e0718]/30 pb-2 font-mono text-xs uppercase tracking-widest text-[#6e0718] transition hover:border-[#6e0718]"
            >
              open academic diary

              <span className="text-base transition-transform duration-300 group-hover:translate-x-2">
                ↗
              </span>
            </Link>
          </div>

          {/* ACADEMIC CARD */}
          <div className="relative">
            <div className="rotate-[2deg] rounded-[2rem] border border-[#6e0718]/15 bg-[#f7f0e3] p-7 shadow-[8px_8px_0px_rgba(110,7,24,0.10)] md:p-9">

              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6e0718]/50">
                  academic archive
                </span>

                <span className="font-serif text-2xl text-[#9e2635]/50">
                  ✦
                </span>
              </div>

              <div className="mt-12">
                <p className="font-serif text-3xl font-bold text-[#24191a]">
                  Ciência da Computação
                </p>

                <p className="mt-2 font-serif italic text-[#6e0718]/70">
                  Centro Universitário UNIESP
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#6e0718]/10 pt-6">

                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                    current CR
                  </p>

                  <p className="mt-1 font-serif text-4xl font-bold text-[#6e0718]">
                    9.2
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                    degree
                  </p>

                  <p className="mt-1 font-serif text-2xl font-bold text-[#24191a]">
                    2026 → 2029
                  </p>
                </div>

              </div>

              <div className="mt-8 border-t border-dashed border-[#6e0718]/15 pt-6">
                <p className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                  current side quest
                </p>

                <p className="mt-2 font-serif text-lg italic text-[#6e0718]">
                  class representative
                </p>

                <p className="mt-1 font-mono text-[9px] text-[#6e0718]/45">
                  first semester → graduation
                </p>
              </div>
            </div>

            <p className="mt-5 rotate-[-2deg] text-center font-serif text-sm italic text-[#6e0718]/50">
              one chapter among many.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}