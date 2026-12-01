import { ProtectedImage } from "@/components/ui/protected-image";
import { AutopilotChapterNav } from "@/components/work/AutopilotChapterNav";

const chapters = [
  {
    number: "01",
    id: "workbench",
    title: "Making the workflow visible",
    feature: "Workbench · Kanban",
    overview:
      "Workbench shows where objects sit in a workflow. Inferred states reveal how work moves.",
    impact:
      "I designed the board so users can spot work that needs attention and open it without losing context.",
    image: "/images/autopilot-case/kanban.png",
    alt: "Autopilot Kanban board showing objects organized by workflow state",
    caption: "The Kanban view makes the current distribution of objects visible at a glance.",
    source: "https://www.palantir.com/docs/foundry/autopilot/workbench-kanban/",
  },
  {
    number: "02",
    id: "graph",
    title: "Revealing what drives each transition",
    feature: "Dependency Graph",
    overview:
      "The graph maps human actions, automations, and dependencies. Selecting an object reveals its path.",
    impact:
      "I separated human and automated steps so users can trace what caused a state change.",
    image: "/images/autopilot-case/process-graph.png",
    alt: "Product Campaign process graph showing connected workflow states, automations, and actions",
    caption: "The process graph connects workflow states to the actions and automations that move objects between them.",
    detailImage: "/images/autopilot-case/work-order-history.png",
    detailAlt: "Selected manufacturing work order showing its process path, change history, edited properties, and Kanban state",
    detailCaption: "Selecting a work order connects its path through the graph to the action and data changes behind a transition.",
    secondaryImage: "/images/autopilot-case/agentic-coverage.png",
    secondaryAlt: "Manufacturing process graph distinguishing agentic and human-operated resources and actions",
    secondaryCaption: "An agentic coverage view separates automated steps from human-operated work.",
    source: "https://www.palantir.com/docs/foundry/autopilot/workbench-graph/",
  },
  {
    number: "03",
    id: "timeline",
    title: "Tracing who changed the data, and when",
    feature: "Object Timeline",
    overview:
      "Object Timeline shows what data changed, when, and which person or agent changed it. Each change links to its execution.",
    impact:
      "I made those answers scannable, with execution details one step deeper for debugging.",
    image: "/images/autopilot-case/object-timeline.png",
    alt: "Patient Discharge Autopilot Object Timeline showing execution times for people and automations",
    caption: "The object timeline puts automated and human activity on the same time axis for investigation.",
    detailImage: "/images/autopilot-case/agent-timeline.png",
    detailAlt: "Agent timeline showing execution tracks and Sourcing Automation details, including edited properties and related objects",
    detailCaption: "A focused agent run shows the action, changed properties, and related objects beside the timeline.",
    source: "https://www.palantir.com/docs/foundry/autopilot/object-timeline/",
  },
  {
    number: "04",
    id: "events",
    title: "Tracing each automation run",
    feature: "Automation Events",
    overview:
      "Automation Events shows run outcomes and how each object was processed.",
    impact:
      "I designed a path from a failed run to the affected object and workflow step.",
    image: "/images/autopilot-case/automation-events.png",
    alt: "Autopilot Automation Events list showing execution outcomes",
    caption: "Expandable run details reveal effects, execution status, and duration.",
    source: "https://www.palantir.com/docs/foundry/autopilot/automation-events/",
  },
];

function AutopilotScreenshot({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-[#2b2b30] bg-[#171719] p-3 sm:p-7"
      style={{
        backgroundImage:
          "linear-gradient(145deg, rgba(45, 45, 52, .56) 0%, rgba(23, 23, 25, 0) 45%), linear-gradient(180deg, #19191c, #121214)",
      }}
    >
      <ProtectedImage
        src={src}
        alt={alt}
        wrapperClassName="relative block overflow-hidden rounded-md bg-white shadow-[0_20px_44px_rgba(0,0,0,0.35)]"
        className="-ml-[2px] -mt-[4px] block h-auto w-[calc(100%+4px)] max-w-none"
      />
    </div>
  );
}

export function AutopilotCaseStudy() {
  return (
    <article className="pb-28">
      <div className="grid gap-6 pt-8 sm:grid-cols-2 sm:gap-10">
        <section>
          <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">Context</p>
          <p className="text-support leading-6 text-ink-muted">
            People and automations change business data as work moves forward, but the history is scattered across records and logs. Debugging means reconstructing what changed, who changed it, and why.
          </p>
        </section>
        <section>
          <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">My role</p>
          <p className="text-support leading-6 text-ink-muted">
            I led product design and front-end implementation for Workbench, Kanban, Dependency Graph, Object Timeline, and Automation Events, working closely with engineers on the underlying architecture.
          </p>
        </section>
      </div>

      <AutopilotChapterNav chapters={chapters} />

      {chapters.map((chapter) => (
        <section key={chapter.id} id={chapter.id} className={`mb-16 scroll-mt-28 ${chapter.number === "01" ? "mt-14" : ""}`}>
          <div className="mb-5">
            <p className="mb-2 text-caption font-medium uppercase tracking-eyebrow text-accent">
              {chapter.number} / {chapter.feature}
            </p>
            <h2 className="max-w-[640px] text-body font-semibold leading-snug text-ink">
              {chapter.title}
            </h2>
          </div>

          <div className="mb-5 max-w-[640px] space-y-3 text-support leading-relaxed text-ink-subtle">
            <p>{chapter.overview}</p>
            <p>{chapter.impact}</p>
          </div>

          <figure>
            <AutopilotScreenshot src={chapter.image} alt={chapter.alt} />
            <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-2 text-caption leading-relaxed text-ink-tertiary">
              <span>{chapter.caption}</span>
              <a href={chapter.source} target="_blank" rel="noopener noreferrer" className="shrink-0 underline underline-offset-2 hover:text-ink">
                Public product documentation ↗
              </a>
            </figcaption>
          </figure>
          {"detailImage" in chapter && chapter.detailImage && (
            <figure className="mt-6">
              <AutopilotScreenshot src={chapter.detailImage} alt={chapter.detailAlt} />
              <figcaption className="mt-3 text-caption leading-relaxed text-ink-tertiary">
                {chapter.detailCaption}
              </figcaption>
            </figure>
          )}
          {"secondaryImage" in chapter && chapter.secondaryImage && (
            <figure className="mt-6">
              <AutopilotScreenshot src={chapter.secondaryImage} alt={chapter.secondaryAlt} />
              <figcaption className="mt-3 text-caption leading-relaxed text-ink-tertiary">
                {chapter.secondaryCaption}
              </figcaption>
            </figure>
          )}
        </section>
      ))}

      <section className="mb-20 pt-2">
        <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">
          Public application / NVIDIA at AIPCon 11
        </p>
        <h2 className="mb-5 max-w-[720px] text-section font-semibold leading-tight tracking-tight text-ink">
          From operational decisions to a governed AI learning loop
        </h2>
        <p className="mb-5 max-w-[760px] text-support leading-6 text-ink-subtle">
          At AIPCon 11, Palantir and NVIDIA showed a supply-chain AI workflow in which decisions and outcomes feed a governed learning loop. My work here covers the Workbench and investigation interfaces above.
        </p>
        <div className="aspect-video overflow-hidden rounded-md border border-[#304557] bg-[#101a25]">
          <iframe
            src="https://www.youtube-nocookie.com/embed/uijZR7hnDGM"
            title="Palantir AIPCon 11 — Autopilot and NVIDIA"
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-caption text-ink-tertiary">
          <a href="https://www.youtube.com/watch?v=uijZR7hnDGM" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
            Watch on YouTube ↗
          </a>
          <a href="https://developer.nvidia.com/blog/from-wafer-out-to-first-token-codifying-supply-chain-expertise-with-nemotron-and-palantir-foundry/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
            NVIDIA technical walkthrough ↗
          </a>
        </div>
      </section>

      <section className="pt-2">
        <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">What this made possible</p>
        <h2 className="mb-4 max-w-[680px] text-section font-semibold leading-tight tracking-tight text-ink">
          From data changes to a workflow people can understand
        </h2>
        <p className="max-w-[670px] text-support leading-6 text-ink-subtle">
          These views connect the current state of work to its dependencies and history, helping teams investigate outcomes and shape knowledge AI can use.
        </p>
      </section>
    </article>
  );
}
