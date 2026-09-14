import Image from "next/image";

export default function UniversityHero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-16 md:pb-32 md:pt-24">
      <div className="mx-auto max-w-6xl">
        {/* Decorative notes */}
        <div className="pointer-events-none absolute right-[8%] top-20 hidden rotate-12 font-serif text-4xl text-[#9e2635]/30 md:block">
          ✦
        </div>

        <div className="pointer-events-none absolute left-[4%] top-72 hidden -rotate-12 font-serif text-3xl text-[#6e0718]/30 md:block">
          ♡
        </div>

        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
          chapter / university
        </p>

        <h1 className="mt-6 max-w-5xl font-serif text-6xl font-bold leading-[0.88] tracking-tight text-[#24191a] md:text-[8rem]">
          I knew where
          <br />
          <span className="italic text-[#6e0718]">
            I was stepping.
          </span>
        </h1>

        <p className="mt-8 max-w-2xl font-serif text-xl leading-8 text-[#4a0612]/65 md:text-2xl">
          An academic archive of the things I&apos;ve learned,
          built, broken, taught and taken responsibility for along
          the way.
        </p>

        {/* University card */}
        <div className="relative mt-20 max-w-4xl">
          <div className="rotate-[-1.5deg] rounded-[2rem] border border-[#6e0718]/20 bg-[#f7f0e3] p-5 shadow-[9px_9px_0px_rgba(110,7,24,0.12)] md:p-7">
            <div className="grid gap-8 md:grid-cols-[180px_1fr_auto] md:items-center">
              <div className="flex justify-center">
                <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-2xl bg-[#d92f2f] p-3 shadow-[4px_4px_0px_rgba(110,7,24,0.12)]">
                  <Image
                    src="/uniesp-logo.png"
                    alt="Centro Universitário UNIESP"
                    width={150}
                    height={150}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6e0718]/55">
                  academic institution
                </p>

                <h2 className="mt-2 font-serif text-3xl font-bold text-[#24191a] md:text-4xl">
                  Centro Universitário UNIESP
                </h2>

                <p className="mt-2 font-serif text-lg italic text-[#6e0718]/70">
                  Ciência da Computação
                </p>

                <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-[#6e0718]/50">
                  undergraduate · 2026 → 2029
                </p>
              </div>

              <div className="border-t border-[#6e0718]/10 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6e0718]/50">
                  current CR
                </p>

                <p className="mt-1 font-serif text-6xl font-bold text-[#6e0718]">
                  9.2
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 rotate-[-1deg] font-serif text-sm italic text-[#6e0718]/55">
            * one very important chapter of the diary.
          </p>
        </div>
      </div>
    </section>
  );
}