import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-32 md:py-40"
    >
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="relative max-w-3xl">

          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
            chapter / about me
          </span>

          <h2 className="mt-5 font-serif text-5xl font-bold leading-[0.95] tracking-tight text-[#24191a] md:text-8xl">
            The human
            <br />
            <span className="italic text-[#6e0718]">
              behind the code.
            </span>
          </h2>

        </div>

        {/* CONTENT */}
        <div className="mt-20 grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-start">

          {/* FOTO */}
          <div className="relative">

            <div className="rotate-[-3deg] rounded-2xl border border-[#6e0718]/20 bg-[#f7f0e3] p-3 shadow-[7px_7px_0px_rgba(110,7,24,0.12)]">

              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#c7b18f]">
                <Image
                  src="/helena-about.png"
                  alt="Helena"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 40vw"/>
              </div>

            </div>

            <p className="mt-5 rotate-[-2deg] text-center font-serif text-sm italic text-[#6e0718]/60">
              somewhere between curiosity & chaos.
            </p>

          </div>

          {/* TEXTO */}
          <div className="space-y-8">

            <div>

              <p className="font-serif text-xl italic text-[#6e0718]">
                dear diary,
              </p>

              <p className="mt-5 text-lg leading-8 text-[#4a0612]/80">
                I&apos;m Helena — a Computer Science student
                fascinated by the space between an idea and
                the moment it becomes something that actually works.
              </p>

            </div>

            <p className="text-base leading-8 text-[#4a0612]/70">
              I like understanding how things work,
              taking them apart, asking too many questions,
              and then trying to build my own version.
              That curiosity has slowly pulled me toward
              Artificial Intelligence, Data and Backend development.
            </p>

            <p className="text-base leading-8 text-[#4a0612]/70">
              I&apos;m not interested in learning technology
              just to collect another item on a list of skills.
              I want to understand the reasoning behind it —
              and use it to solve problems that actually matter.
            </p>

            {/* ASSINATURA */}
            <div className="pt-4 font-serif text-lg italic text-[#6e0718]">
              — Helena
            </div>

          </div>

        </div>

        {/* CURRENTLY */}
        <div className="mt-28">

          <div className="mb-8 flex items-center gap-4">

            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#6e0718]">
              currently on my desk
            </span>

            <div className="h-px flex-1 bg-[#6e0718]/15" />

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <AboutNote
              icon="✦"
              title="Artificial Intelligence"
              text="Learning how intelligent systems are built and how they can become useful."
              rotation="-rotate-1"
            />

            <AboutNote
              icon="⌘"
              title="Data"
              text="Exploring the path from messy information to meaningful decisions."
              rotation="rotate-1"
            />

            <AboutNote
              icon="{}"
              title="Backend"
              text="APIs, databases, architecture and everything that happens behind the screen."
              rotation="-rotate-2"
            />

            <AboutNote
              icon="✎"
              title="Building"
              text="The best way I know to learn something is to try building it."
              rotation="rotate-2"
            />

          </div>

        </div>

      </div>
    </section>
  );
}


function AboutNote({
  icon,
  title,
  text,
  rotation,
}: {
  icon: string;
  title: string;
  text: string;
  rotation: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-[#6e0718]/15 bg-[#f7f0e3] p-6 shadow-[4px_4px_0px_rgba(110,7,24,0.08)] ${rotation}`}
    >
      <span className="text-xl text-[#6e0718]">
        {icon}
      </span>

      <h3 className="mt-5 font-serif text-xl font-bold text-[#24191a]">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-[#4a0612]/65">
        {text}
      </p>
    </div>
  );
}