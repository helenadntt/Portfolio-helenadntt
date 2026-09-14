const completed = [
  "Introduction to Programming",
  "Frontend",
  "Monitor — Introduction to Programming",
  "Monitor — Frontend",
  "Class Representative",
  "Object-Oriented Programming — Java",
  "Data Structures — Python",
];

const current = [
  "APS",
  "Project",
  "Backend — Spring",
  "Calculus I",
  "Advanced Databases",
];

export default function AcademicChecklist() {
  return (
    <section className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#6e0718]">
            laboratory / checklist
          </p>

          <h2 className="mt-4 font-serif text-5xl font-bold text-[#24191a] md:text-7xl">
            Things I&apos;ve
            <br />
            <span className="italic text-[#6e0718]">
              checked off.
            </span>
          </h2>
        </div>

        <div className="relative rotate-[0.4deg] rounded-[2rem] border border-[#6e0718]/15 bg-[#f7f0e3] p-7 shadow-[8px_8px_0px_rgba(110,7,24,0.08)] md:p-12">
          {/* Red margin */}
          <div className="absolute bottom-0 left-12 top-0 hidden w-px bg-[#9e2635]/15 md:block" />

          <div className="md:pl-10">
            <div className="space-y-4">
              {completed.map((item) => (
                <ChecklistItem
                  key={item}
                  text={item}
                  type="done"
                />
              ))}
            </div>

            <div className="my-8 border-t border-dashed border-[#6e0718]/20" />

            <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.25em] text-[#6e0718]/50">
              currently writing...
            </p>

            <div className="space-y-4">
              {current.map((item) => (
                <ChecklistItem
                  key={item}
                  text={item}
                  type="current"
                />
              ))}
            </div>

            <div className="my-8 border-t border-dashed border-[#6e0718]/20" />

            <ChecklistItem
              text="Graduate"
              type="future"
            />
          </div>

          <p className="mt-10 text-right font-serif text-sm italic text-[#6e0718]/45">
            yes, the list is getting longer.
          </p>
        </div>
      </div>
    </section>
  );
}

function ChecklistItem({
  text,
  type,
}: {
  text: string;
  type: "done" | "current" | "future";
}) {
  const icon =
    type === "done"
      ? "☑"
      : type === "current"
        ? "◉"
        : "□";

  return (
    <div className="flex items-center gap-4">
      <span
        className={`font-mono text-lg ${
          type === "done"
            ? "text-[#6e0718]"
            : type === "current"
              ? "text-[#9e2635]"
              : "text-[#6e0718]/30"
        }`}
      >
        {icon}
      </span>

      <span
        className={`font-serif text-lg ${
          type === "done"
            ? "text-[#4a0612]/75"
            : type === "current"
              ? "font-semibold text-[#24191a]"
              : "text-[#4a0612]/40"
        }`}
      >
        {text}
      </span>

      {type === "current" && (
        <span className="font-mono text-[8px] uppercase tracking-widest text-[#9e2635]/60">
          now
        </span>
      )}
    </div>
  );
}