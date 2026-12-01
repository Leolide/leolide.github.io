"use client";


const EXPERTISES = [
  {
    num: "01",
    title: "0→1 Product Design",
    desc: "From ambiguity to a shipped product.",
  },
  {
    num: "02",
    title: "Design Engineering",
    desc: "Production code, systems, and components.",
  },
  {
    num: "03",
    title: "AI & Agentic Workflow Design",
    desc: "Human-agent workflows and observability.",
  },
];

export function Expertises() {
  return (
    <div className="mb-10">
      <p className="text-ink-subtle text-caption font-medium tracking-eyebrow uppercase mb-4">
        Expertises
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {EXPERTISES.map((item) => (
          <div
            key={item.num}
            className="rounded-xl border border-hairline bg-surface-1 p-4 flex flex-col gap-2"
          >
            <span className="text-ink-tertiary text-caption font-mono">{item.num}</span>
            <div>
              <h3 className="text-ink text-support font-semibold leading-snug tracking-tight mb-1">
                {item.title}
              </h3>
              <p className="text-ink-subtle text-caption leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
