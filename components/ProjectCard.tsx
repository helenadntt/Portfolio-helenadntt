type ProjectCardProps = {
  number: string;
  date: string;
  title: string;
  subtitle: string;
  excerpt: string;
  tags: string[];
  type: string;
  status: string;
  slug: string;
};

export default function ProjectCard({
  number,
  date,
  title,
  subtitle,
  excerpt,
  tags,
  type,
  status,
  slug,
}: ProjectCardProps) {
  return (
    <a
      href={`/projects/${slug}`}
      className="group block"
    >
      <article className="relative overflow-hidden rounded-[1.75rem] border border-[#6e0718]/20 bg-[#f7f0e3] p-7 shadow-[6px_6px_0px_rgba(110,7,24,0.10)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[10px_10px_0px_rgba(110,7,24,0.15)]">

        {/* número */}
        <div className="flex items-start justify-between">

          <span className="font-mono text-xs text-[#6e0718]/50">
            ENTRY / {number}
          </span>

          <span className="font-mono text-xs text-[#6e0718]/50">
            {date}
          </span>

        </div>


        {/* pequeno rabisco */}
        <div className="absolute right-7 top-16 text-2xl text-[#9e2635]/60 transition-transform duration-500 group-hover:rotate-12">
          ✦
        </div>


        {/* conteúdo */}
        <div className="mt-16">

          <p className="font-serif text-sm italic text-[#9e2635]">
            {type}
          </p>

          <h3 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#24191a]">
            {title}
          </h3>

          <p className="mt-2 font-serif text-lg italic text-[#6e0718]/75">
            {subtitle}
          </p>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#4a0612]/70">
            {excerpt}
          </p>

        </div>


        {/* tags */}
        <div className="mt-8 flex flex-wrap gap-2">

          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#6e0718]/20 bg-[#e8d8b8]/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-[#6e0718]/70"
            >
              {tag}
            </span>
          ))}

        </div>


        {/* rodapé */}
        <div className="mt-9 flex items-center justify-between border-t border-[#6e0718]/10 pt-5">

          <span className="font-serif text-sm italic text-[#6e0718]/60">
            {status}
          </span>

          <span className="flex items-center gap-2 font-mono text-xs text-[#6e0718]">

            read entry

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              ↗
            </span>

          </span>

        </div>

      </article>
    </a>
  );
}