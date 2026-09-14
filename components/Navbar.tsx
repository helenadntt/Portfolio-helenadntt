export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#6e0718]/20 bg-[#e8d8b8]/90 px-5 py-3 shadow-sm backdrop-blur-md">

        <a
          href="/"
          className="font-serif text-lg font-bold tracking-tight text-[#4a0612]"
        >
          helenantt<span className="text-[#9e2635]">.</span>
        </a>

        <div className="hidden items-center gap-6 text-sm text-[#4a0612] md:flex">
          <a href="#diary" className="transition hover:text-[#9e2635]">
            diary
          </a>

          <a href="#projects" className="transition hover:text-[#9e2635]">
            projects
          </a>

          <a href="/university" className="transition hover:text-[#9e2635]">
            university
          </a>

          <a href="#about" className="transition hover:text-[#9e2635]">
            about
          </a>

          <a href="#contact" className="transition hover:text-[#9e2635]">
            contact
          </a>
        </div>

        <button
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6e0718] text-[#e8d8b8] transition hover:scale-105"
        >
          ⌕
        </button>

      </div>
    </nav>
  );
}