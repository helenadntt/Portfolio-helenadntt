export default function DiaryHero() {
  return (
    <section
      id="diary"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-24 pt-32"
    >
      {/* pequenas decorações */}
      <span className="absolute left-[8%] top-[28%] rotate-[-12deg] text-2xl text-[#6e0718]">
        ✦
      </span>

      <span className="absolute right-[12%] top-[35%] rotate-[15deg] text-xl text-[#9e2635]">
        ♡
      </span>

      <span className="absolute bottom-[18%] left-[15%] text-sm text-[#6e0718]/60">
        ✎
      </span>

      <div className="relative z-10 w-full max-w-5xl">

        {/* data */}
        <div className="mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#6e0718]/70">
          <span>10.09.2005</span>
          <span>•</span>
          <span>entry #001</span>
        </div>

        {/* diário */}
        <div className="relative rounded-[2rem] border border-[#6e0718]/20 bg-[#f7f0e3] p-8 shadow-[8px_8px_0px_rgba(110,7,24,0.12)] md:p-16">

          <div className="absolute right-8 top-8 rotate-3 rounded-sm border border-[#6e0718]/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#6e0718]/60">
            personal archive
          </div>

          <p className="font-serif text-xl italic text-[#6e0718] md:text-2xl">
            dear diary,
          </p>

          <h1 className="mt-6 max-w-4xl font-serif text-5xl font-bold leading-[0.95] tracking-tight text-[#24191a] md:text-8xl">
            I turn curiosity
            <br />
            into <span className="text-[#6e0718]">code.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#4a0612]/75 md:text-lg">
            I&apos;m Helena — a Computer Science student exploring
            Artificial Intelligence, Data and Backend development.
            This is where I keep track of the things I build,
            break, learn and obsess over.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">

            <a
              href="#projects"
              className="rounded-full bg-[#6e0718] px-6 py-3 text-sm font-medium text-[#f7f0e3] transition hover:-translate-y-1"
            >
              read my entries →
            </a>

            <span className="rotate-[-2deg] border border-[#6e0718]/30 bg-[#e8d8b8] px-4 py-2 font-serif text-sm italic text-[#6e0718]">
              currently learning: AI
            </span>

          </div>

        </div>

        {/* assinatura */}
        <div className="mt-5 flex justify-end pr-8 font-serif text-sm italic text-[#6e0718]/70">
          — Helena
        </div>

      </div>

    </section>
  );
}