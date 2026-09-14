import Link from "next/link";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <main className="min-h-screen bg-[#e8d8b8] px-6 py-12 text-[#24191a]">

      <div className="mx-auto max-w-4xl">

        {/* VOLTAR */}

        <Link
          href="/#projects"
          className="font-mono text-xs uppercase tracking-widest text-[#6e0718] transition hover:opacity-60"
        >
          ← back to diary
        </Link>


        {/* CABEÇALHO */}

        <header className="mt-20">

          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
            diary entry / {slug}
          </p>

          <h1 className="mt-5 font-serif text-6xl font-bold leading-none md:text-8xl">
            Aquarela
            <br />
            <span className="italic text-[#6e0718]">
              IA
            </span>
          </h1>

          <p className="mt-7 max-w-2xl font-serif text-xl italic text-[#6e0718]/70">
            technology that adapts to people.
          </p>

          <div className="mt-8 flex gap-4 font-mono text-xs text-[#6e0718]/60">
            <span>08.2026</span>
            <span>•</span>
            <span>AI</span>
            <span>•</span>
            <span>Accessibility</span>
          </div>

        </header>


        {/* DIÁRIO */}

        <article className="mt-20 rounded-[2rem] border border-[#6e0718]/20 bg-[#f7f0e3] p-8 shadow-[8px_8px_0px_rgba(110,7,24,0.10)] md:p-14">

          <p className="font-serif text-xl italic text-[#6e0718]">
            dear diary,
          </p>

          <p className="mt-8 text-lg leading-8 text-[#4a0612]/80">
            This is where the project story begins.
          </p>


          {/* NOTA */}

          <div className="my-12 rotate-[-1deg] border-l-4 border-[#6e0718] bg-[#e8d8b8]/50 p-6">

            <p className="font-mono text-[10px] uppercase tracking-widest text-[#6e0718]/60">
              02:13 AM — first idea
            </p>

            <p className="mt-3 font-serif text-lg italic text-[#4a0612]">
              “Okay... what if the technology adapted to the person,
              instead of asking the person to adapt to the technology?”
            </p>

          </div>


          {/* SEÇÃO */}

          <h2 className="font-serif text-3xl font-bold">
            01 — The problem
          </h2>

          <p className="mt-5 leading-8 text-[#4a0612]/75">
            Here we document the actual problem that motivated
            the project and why it was worth exploring.
          </p>


          {/* CÓDIGO */}

          <h2 className="mt-16 font-serif text-3xl font-bold">
            02 — The code
          </h2>

          <div className="mt-6 overflow-hidden rounded-2xl bg-[#24191a] p-6 font-mono text-sm leading-7 text-[#f7f0e3]">

            <p className="text-[#e8d8b8]/60">
              // diary note: this was definitely not the final version
            </p>

            <p className="mt-4">
              <span className="text-[#e8d8b8]">const</span>{" "}
              solution = {"{"}
            </p>

            <p className="pl-6">
              problem: <span>&quot;accessibility&quot;</span>,
            </p>

            <p className="pl-6">
              approach: <span>&quot;adaptive AI&quot;</span>,
            </p>

            <p>
              {"}"};
            </p>

          </div>


          {/* APRENDIZADOS */}

          <h2 className="mt-16 font-serif text-3xl font-bold">
            03 — What I learned
          </h2>

          <p className="mt-5 leading-8 text-[#4a0612]/75">
            The most important part of a project is not always
            the final result. Sometimes it is understanding
            why the first idea failed.
          </p>

        </article>


        {/* FIM */}

        <div className="py-20 text-center">

          <p className="font-serif text-lg italic text-[#6e0718]/60">
            entry saved.
          </p>

          <Link
            href="/#projects"
            className="mt-4 inline-block font-mono text-xs uppercase tracking-widest text-[#6e0718]"
          >
            ← continue reading
          </Link>

        </div>

      </div>

    </main>
  );
}