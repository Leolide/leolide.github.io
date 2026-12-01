import { ProtectedImage } from "@/components/ui/protected-image";

const sources = {
  stack: "https://www.palantir.com/docs/foundry/aip/agent-stack",
  builder: "https://www.palantir.com/docs/foundry/agent-builder/overview/",
  manager: "https://www.palantir.com/docs/foundry/agent-manager/overview/",
};

export function AgentStackCaseStudy() {
  return (
    <article className="pb-16">
      <div className="mb-9 rounded-xl border border-hairline bg-surface-1 px-5 py-4 text-support leading-6 text-ink-subtle">
        <strong className="font-semibold text-ink">Editorial draft.</strong> This page establishes the public product context. The personal role, design decisions, implementation, and outcomes will be added after they are confirmed.
      </div>

      <div className="grid gap-6 border-t border-hairline pt-8 sm:grid-cols-2 sm:gap-10">
        <section>
          <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">Context</p>
          <p className="text-support leading-6 text-ink-muted">
            Agent work can cross applications and pause for human input. People need to see what happened, what information the agent used, and what comes next.
          </p>
        </section>
        <section>
          <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">Product</p>
          <p className="text-support leading-6 text-ink-muted">
            Agent Stack connects visual and code-based agent building with sessions that teams can run, monitor, and investigate.
          </p>
        </section>
      </div>

      <section className="mb-14 mt-10 border-t border-hairline pt-6">
        <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">01 / Product model</p>
        <h2 className="mb-5 max-w-[680px] text-section font-semibold leading-tight tracking-tight text-ink">
          A task that can pause and continue
        </h2>
        <p className="mb-6 max-w-[690px] text-support leading-6 text-ink-subtle">
          A session holds an agent&apos;s state, context, and event history. Typed context items share information across people and systems; events move the task forward or pause it for review.
        </p>
        <figure>
          <div className="overflow-hidden rounded-xl border border-hairline bg-[#f5f6f7] p-3 sm:p-6">
            <ProtectedImage
              src="https://www.palantir.com/docs/resources/foundry/aip/stack-agent-session.png"
              alt="Palantir Agent Stack session showing a task, agent actions, and participant input"
              className="block h-auto w-full rounded-md"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-caption leading-relaxed text-ink-tertiary">
            <span>A session keeps the task and its history together.</span>
            <a href={sources.stack} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">Public product documentation ↗</a>
          </figcaption>
        </figure>
      </section>

      <section className="mb-14 border-t border-hairline pt-6">
        <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">02 / Product surfaces</p>
        <h2 className="mb-6 max-w-[680px] text-section font-semibold leading-tight tracking-tight text-ink">
          From building an agent to understanding its behavior
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
          <div>
            <h3 className="mb-2 text-support font-semibold text-ink">Agent Builder</h3>
            <p className="text-support leading-6 text-ink-subtle">Configure, preview, debug, and publish agents visually.</p>
            <a href={sources.builder} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-caption text-ink-tertiary underline underline-offset-2 hover:text-ink">Explore Agent Builder ↗</a>
          </div>
          <div>
            <h3 className="mb-2 text-support font-semibold text-ink">Agent Manager</h3>
            <p className="text-support leading-6 text-ink-subtle">Monitor sessions and investigate agent behavior across applications.</p>
            <a href={sources.manager} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-caption text-ink-tertiary underline underline-offset-2 hover:text-ink">Explore Agent Manager ↗</a>
          </div>
        </div>
      </section>

      <section className="border-t border-hairline pt-10">
        <p className="mb-3 text-caption font-medium uppercase tracking-eyebrow text-ink-tertiary">To complete this case study</p>
        <h2 className="mb-4 max-w-[680px] text-section font-semibold leading-tight tracking-tight text-ink">The personal contribution</h2>
        <p className="max-w-[680px] text-support leading-6 text-ink-subtle">
          Your specific design and engineering contributions will go here once confirmed.
        </p>
      </section>
    </article>
  );
}
