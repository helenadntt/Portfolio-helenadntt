export default function DegreeStatus() {
  return (
    <section className="relative overflow-hidden px-6 pb-36 pt-24 md:pb-48">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]/60">
          degree status
        </p>

        <h2 className="mt-5 font-serif text-5xl font-bold text-[#24191a] md:text-7xl">
          ● IN PROGRESS
        </h2>

        <div className="mx-auto mt-12 max-w-2xl">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#6e0718]/50">
            <span>2026</span>
            <span>2029</span>
          </div>

          <div className="mt-3 h-5 overflow-hidden rounded-full border border-[#6e0718]/20 bg-[#f7f0e3] p-1">
            <div className="h-full w-[35%] rounded-full bg-[#6e0718]" />
          </div>
        </div>

        <p className="mt-8 font-mono text-xs tracking-widest text-[#6e0718]/45">
          ██████████░░░░░░░░░
        </p>

        <p className="mt-5 font-serif text-xl italic text-[#6e0718]/65">
          still loading...
        </p>

        <div className="mx-auto mt-16 max-w-xl border-t border-[#6e0718]/10 pt-10">
          <p className="font-serif text-2xl leading-9 text-[#24191a] md:text-3xl">
            There are still a few pages
            <br />
            left to write.
          </p>

          <p className="mt-5 font-serif text-base italic text-[#6e0718]/55">
            the direction was there.
            <br />
            the map is still being drawn.
          </p>
        </div>
      </div>
    </section>
  );
}