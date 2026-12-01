const chapters = [
  { id: "purpose", number: "01", label: "The problem" },
  { id: "patterns", number: "02", label: "Component patterns" },
  { id: "architecture", number: "03", label: "System architecture" },
  { id: "developer-experience", number: "04", label: "Developer experience" },
];

function SectionHeading({ number, label, title }: { number: string; label: string; title: string }) {
  return (
    <div className="mb-6 border-t border-hairline pt-5">
      <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">{number} / {label}</p>
      <h2 className="max-w-[680px] text-section font-semibold leading-tight tracking-tight text-ink">{title}</h2>
    </div>
  );
}

function TwoColumns({ overview, impact }: { overview: string; impact: string }) {
  return (
    <div className="mb-6 grid gap-6 sm:grid-cols-2 sm:gap-10">
      <div>
        <h3 className="mb-2 text-caption font-semibold text-ink">Product overview</h3>
        <p className="text-support leading-6 text-ink-subtle">{overview}</p>
      </div>
      <div>
        <h3 className="mb-2 text-caption font-semibold text-ink">My impact</h3>
        <p className="text-support leading-6 text-ink-subtle">{impact}</p>
      </div>
    </div>
  );
}

export function OsdkCaseStudy() {
  return (
    <article className="pb-16">
      <div className="grid gap-6 border-t border-hairline pt-8 sm:grid-cols-2 sm:gap-10">
        <section>
          <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">Context</p>
          <p className="text-support leading-6 text-ink-muted">
            The Ontology SDK gives builders access to Foundry data, but each application still needs tables, filters, forms, and their interaction states. The OSDK Component Library turns those recurring patterns into reusable components.
          </p>
        </section>
        <section>
          <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">My role</p>
          <p className="text-support leading-6 text-ink-muted">
            I designed and implemented ObjectTable, FilterList, ActionForm, theming, and Storybook examples—connecting interface behavior with the APIs developers use.
          </p>
        </section>
      </div>

      <nav aria-label="Case study chapters" className="my-9 flex flex-wrap gap-x-6 gap-y-2 border-y border-hairline py-4 text-caption text-ink-subtle">
        {chapters.map((chapter) => (
          <a key={chapter.id} href={`#${chapter.id}`} className="transition-colors hover:text-ink">
            <span className="mr-2 text-ink-tertiary">{chapter.number}</span>{chapter.label}
          </a>
        ))}
      </nav>

      <section id="purpose" className="mb-14 scroll-mt-28">
        <SectionHeading number="01" label="The problem" title="From low-level hooks to useful interfaces" />
        <TwoColumns
          overview="The library connects Ontology data to ready-to-use tables, filters, and forms through @osdk/react."
          impact="I designed the first components as both interfaces and APIs, so builders could configure them for different applications."
        />
        <div className="grid gap-3 rounded-xl border border-hairline bg-surface-1 p-5 sm:grid-cols-3 sm:p-7" role="img" aria-label="Conceptual diagram from Ontology data through OSDK React to application components">
          {[
            { step: "01", title: "Ontology data", detail: "Objects · object sets · actions" },
            { step: "02", title: "OSDK React", detail: "Typed hooks · loading · caching" },
            { step: "03", title: "Components", detail: "Tables · filters · forms" },
          ].map((item) => (
            <div key={item.step} className="min-h-32 rounded-lg border border-hairline bg-surface-2 p-5">
              <span className="text-caption text-ink-tertiary">{item.step}</span>
              <p className="mt-6 text-body font-medium text-ink">{item.title}</p>
              <p className="mt-1 text-caption text-ink-subtle">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-caption text-ink-tertiary">Conceptual model based on the public package architecture. <a href="https://github.com/palantir/osdk-ts/blob/main/packages/react-components/README.md" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">Read the library overview ↗</a></p>
      </section>

      <section id="patterns" className="mb-14 scroll-mt-28">
        <SectionHeading number="02" label="Component patterns" title="Designing around the work developers repeat" />
        <TwoColumns
          overview="ObjectTable, FilterList, and ActionForm cover reading, narrowing, and changing Ontology data."
          impact="I designed and built all three, including selection, validation, loading, error, and submission states."
        />
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {[
            { title: "ObjectTable", detail: "Sort, select, and edit business data.", link: "https://palantir.github.io/osdk-ts/react-components/ObjectTable/" },
            { title: "FilterList", detail: "Narrow an Object Set with visible filter state.", link: "https://palantir.github.io/osdk-ts/react-components/FilterList/" },
            { title: "ActionForm", detail: "Run an Ontology Action with clear validation.", link: "https://palantir.github.io/osdk-ts/react-components/ActionForm/" },
          ].map((item) => (
            <a key={item.title} href={item.link} target="_blank" rel="noopener noreferrer" className="group rounded-lg border border-hairline bg-surface-1 p-5 transition-colors hover:border-hairline-strong">
              <p className="text-support font-medium text-ink">{item.title} <span className="text-ink-tertiary group-hover:text-ink">↗</span></p>
              <p className="mt-2 text-caption leading-5 text-ink-subtle">{item.detail}</p>
            </a>
          ))}
        </div>
        <figure>
          <div className="overflow-hidden rounded-xl border border-[#2b2b30] bg-[#171719] p-3 sm:p-6">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/osdk-components-poster.png"
              className="block aspect-video w-full rounded-md bg-white object-contain"
              aria-label="OSDK React Components Storybook walkthrough"
            >
              <source src="/videos/osdk-components.mp4" type="video/mp4" />
              <a href="/videos/osdk-components.mp4">Download the component walkthrough</a>
            </video>
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-caption leading-relaxed text-ink-tertiary">
            <span>20-second Storybook walkthrough of the OSDK React Components library.</span>
          </figcaption>
        </figure>
        <a href="https://youtu.be/O7aeOmnbCuo" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-md border border-hairline px-4 py-2 text-caption font-medium text-ink transition-colors hover:border-hairline-strong">
          Watch the longer component walkthrough <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section id="architecture" className="mb-14 scroll-mt-28">
        <SectionHeading number="03" label="System architecture" title="A component people can use, customize, and extend" />
        <TwoColumns
          overview="The library separates Ontology data behavior from base UI components and smaller building blocks."
          impact="I built the token-based theming system and checked that defaults, customization, and React APIs worked together."
        />
        <div className="rounded-xl border border-hairline bg-surface-1 p-6 sm:p-8">
          <p className="mb-6 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">Three levels of control</p>
          <div className="space-y-3">
            {[
              { level: "01", name: "Drop-in component", description: "Ontology-aware data and UI together." },
              { level: "02", name: "Base component", description: "Bring your own data or visual treatment." },
              { level: "03", name: "Building blocks", description: "Compose a custom layout from smaller parts." },
            ].map((item) => (
              <div key={item.level} className="grid gap-2 rounded-lg border border-hairline bg-surface-2 p-4 sm:grid-cols-[32px_180px_1fr] sm:items-center sm:gap-4">
                <span className="text-caption text-ink-tertiary">{item.level}</span>
                <span className="text-support font-medium text-ink">{item.name}</span>
                <span className="text-caption leading-5 text-ink-subtle">{item.description}</span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-caption leading-5 text-ink-tertiary">The package also exposes CSS tokens, so applications can theme components without forking their internals.</p>
        </div>
        <p className="mt-3 text-caption text-ink-tertiary">Architecture and theming described in the <a href="https://github.com/palantir/osdk-ts/blob/main/packages/react-components/README.md" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">public library README ↗</a></p>
      </section>

      <section id="developer-experience" className="mb-14 scroll-mt-28">
        <SectionHeading number="04" label="Developer experience" title="Making the system understandable beyond my team" />
        <TwoColumns
          overview="Storybook shows component variants and interaction states before integration."
          impact="I built live examples for ObjectTable, FilterList, and ActionForm so developers could test configurations and behavior."
        />
        <a href="https://palantir.github.io/osdk-ts/storybook/?path=%2Fdocs%2Fdocs-welcome--docs" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-hairline px-4 py-2 text-caption font-medium text-ink hover:border-hairline-strong">Browse the live Storybook ↗</a>
      </section>

      <section className="border-t border-hairline pt-10">
        <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">Outcome</p>
        <h2 className="mb-4 max-w-[680px] text-section font-semibold leading-tight tracking-tight text-ink">A reusable foundation for Foundry builders</h2>
        <p className="max-w-[670px] text-support leading-6 text-ink-subtle">The library is now a public beta that developers can install, inspect, and adapt. The adoption figures below describe use of the whole package, not my individual contribution.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="https://github.com/palantir/osdk-ts/tree/main/packages/react-components" target="_blank" rel="noopener noreferrer" className="rounded-md border border-hairline px-4 py-2 text-caption font-medium text-ink hover:border-hairline-strong">Read the open-source package ↗</a>
        </div>
      </section>
    </article>
  );
}
