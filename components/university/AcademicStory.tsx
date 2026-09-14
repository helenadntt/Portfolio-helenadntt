export default function AcademicStory() {
  return (
    <section className="relative overflow-hidden px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-14 md:grid-cols-[0.35fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
              entry / 001
            </p>

            <p className="mt-4 rotate-[-2deg] font-serif text-sm italic text-[#9e2635]/70">
              the beginning
            </p>
          </div>

          <article className="relative max-w-3xl">
            <span className="absolute -left-7 -top-8 font-serif text-5xl text-[#9e2635]/20">
              “
            </span>

            <p className="font-serif text-2xl leading-9 text-[#6e0718] md:text-3xl">
              dear diary,
            </p>

            <div className="mt-7 space-y-6 text-base leading-8 text-[#4a0612]/75 md:text-lg">
              <p className="font-serif text-2xl font-semibold leading-9 text-[#24191a] md:text-3xl">
                I didn&apos;t enter Computer Science looking for a
                direction.
                <br />
                I already knew where I was stepping.
              </p>

              <p>
                From the beginning, I knew I wanted to be close to
                technology and understand what happens behind the
                things we use every day.
              </p>

              <p>
                In my first semester, I became a monitor in
                Introduction to Programming and Frontend. I also
                became my class representative — a role I still hold
                today and intend to carry until the end of the degree.
              </p>

              <p>
                Since then, the degree has become more than a list of
                subjects. It has become a record of the things I chose
                to learn, the responsibilities I took on and the
                technologies I gradually added to my toolbox.
              </p>

              <p className="font-serif text-xl italic text-[#6e0718]">
                The direction was there.
                <br />
                The map is still being drawn.
              </p>
            </div>

            <div className="mt-10 border-l-2 border-[#6e0718]/20 pl-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#6e0718]/50">
                note to self
              </p>

              <p className="mt-2 font-serif text-sm italic text-[#4a0612]/60">
                when I care about something, apparently I don&apos;t
                really know how to stay on the sidelines.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}