export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-32 md:py-40"
    >
      <div className="mx-auto max-w-6xl">

        {/* TOP NOTE */}
        <div className="mb-16 flex items-center justify-between">

          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#6e0718]/60">
            final page / contact
          </span>

          <span className="rotate-2 font-serif text-sm italic text-[#6e0718]/50">
            entry saved.
          </span>

        </div>

        {/* MAIN */}
        <div className="relative grid gap-16 md:grid-cols-[1.2fr_0.8fr] md:items-end">

          {/* TEXT */}
          <div>

            <span className="font-serif text-2xl italic text-[#9e2635]/70">
              dear future collaborator,
            </span>

            <h2 className="mt-6 font-serif text-6xl font-bold leading-[0.88] tracking-tight text-[#24191a] md:text-[7rem]">
              Let&apos;s build
              <br />
              <span className="italic text-[#6e0718]">
                something.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#4a0612]/70">
              If something in this little corner of the internet
              caught your attention, I&apos;d love to hear from you.
            </p>

            <p className="mt-5 max-w-xl font-serif text-lg italic leading-8 text-[#6e0718]/70">
              Ideas, opportunities, projects, questions —
              the diary is open.
            </p>

          </div>

          {/* CONTACT CARD */}
          <div className="relative">

            <div className="absolute -top-4 left-1/2 z-10 h-8 w-28 -translate-x-1/2 rotate-[-3deg] bg-[#c7b18f]/70" />

            <div className="rotate-[2deg] rounded-[1.75rem] border border-[#6e0718]/20 bg-[#f7f0e3] p-7 shadow-[8px_8px_0px_rgba(110,7,24,0.10)] md:p-9">

              <div className="flex items-center justify-between">

                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#6e0718]/50">
                  leave a note
                </span>

                <span className="font-serif text-xl text-[#9e2635]/50">
                  ♡
                </span>

              </div>

              {/* EMAIL */}
              <a
                href="mailto:helenadnttrombetta@gmail.com"
                className="group mt-10 block border-b border-[#6e0718]/15 pb-6"
              >
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                  email
                </span>

                <div className="mt-2 flex items-center justify-between gap-4">

                  <span className="font-serif text-xl font-bold text-[#24191a]">
                    say hello
                  </span>

                  <span className="text-lg text-[#6e0718] transition-transform duration-300 group-hover:translate-x-2">
                    ↗
                  </span>

                </div>
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/helenadntt"
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-b border-[#6e0718]/15 py-6"
              >
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                  professional archive
                </span>

                <div className="mt-2 flex items-center justify-between gap-4">

                  <span className="font-serif text-xl font-bold text-[#24191a]">
                    LinkedIn
                  </span>

                  <span className="text-lg text-[#6e0718] transition-transform duration-300 group-hover:translate-x-2">
                    ↗
                  </span>

                </div>
              </a>

              {/* GITHUB */}
              <a
                href="https://github.com/lenadntt"
                target="_blank"
                rel="noopener noreferrer"
                className="group block py-6"
              >
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#6e0718]/45">
                  code archive
                </span>

                <div className="mt-2 flex items-center justify-between gap-4">

                  <span className="font-serif text-xl font-bold text-[#24191a]">
                    GitHub
                  </span>

                  <span className="text-lg text-[#6e0718] transition-transform duration-300 group-hover:translate-x-2">
                    ↗
                  </span>

                </div>
              </a>

            </div>

            <p className="mt-6 rotate-[-2deg] text-center font-serif text-sm italic text-[#6e0718]/50">
              no formalities necessary.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}