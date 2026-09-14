export default function AcademicRecord() {
  return (
    <section className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
          archive / academic record
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-[#6e0718]/15 bg-[#f7f0e3] p-8 shadow-[6px_6px_0px_rgba(110,7,24,0.07)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6e0718]/50">
              current CR
            </p>

            <div className="mt-4 flex items-end gap-4">
              <span className="font-serif text-8xl font-bold leading-none text-[#6e0718]">
                9.2
              </span>

              <span className="mb-2 font-serif text-sm italic text-[#4a0612]/50">
                academic performance
              </span>
            </div>

            <div className="mt-8 h-2 overflow-hidden rounded-full bg-[#e8d8b8]">
              <div
                className="h-full rounded-full bg-[#6e0718]"
                style={{ width: "92%" }}
              />
            </div>

            <p className="mt-3 font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/40">
              92% of the way through this little bar
            </p>
          </div>

          <div className="rotate-[1deg] rounded-[2rem] border border-[#6e0718]/15 bg-[#e8d8b8]/50 p-8 shadow-[6px_6px_0px_rgba(110,7,24,0.05)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6e0718]/50">
              language note
            </p>

            <p className="mt-7 font-serif text-7xl font-bold text-[#6e0718]">
              C2
            </p>

            <p className="mt-2 font-serif text-lg italic text-[#4a0612]/65">
              English
            </p>

            <div className="mt-8 border-t border-[#6e0718]/10 pt-5">
              <p className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/40">
                proficiency
              </p>

              <p className="mt-2 font-serif text-xl text-[#24191a]">
                Proficient
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}