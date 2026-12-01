"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import worksData from "@/content/works-featured.json";
import { imageGuardProps } from "@/components/ui/protected-image";
import { usePageExit } from "@/lib/page-transition";

type Work = (typeof worksData)[number];

/** Writes the cursor position onto the card as CSS vars, so the spotlight follows it
 *  without a React re-render on every mousemove. */
function trackSpotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function WorkCard({ work }: { work: Work }) {
  const exitTo = usePageExit();
  const inner = (
    <div
      className="group relative isolate w-full h-full cursor-pointer rounded-xl overflow-hidden border border-white/[0.045] transition-[border-color] duration-300 hover:border-white/[0.1]"
      style={{
        background: `radial-gradient(ellipse at 50% -10%, rgba(${work.accent},0.12) 0%, transparent 60%), linear-gradient(180deg, #121214 0%, #08080a 100%)`,
      }}
      onMouseMove={trackSpotlight}
    >
      {/* Spotlight: an accent-tinted light that follows the cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(${work.accent},0.22), transparent 65%)`,
        }}
      />

      {/* Floating mock image — centered, contained */}
      <div className="absolute inset-0 flex items-center justify-center px-8 pointer-events-none">
        <img
          src={work.image}
          alt={work.title}
          className={`w-full object-contain group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] h-[180px] sm:h-[250px] lg:h-[280px] ${work.slug === "autopilot" ? "opacity-90" : "opacity-70"}`}
          style={{ filter: "drop-shadow(0 8px 40px rgba(0,0,0,0.6))", mixBlendMode: work.slug === "autopilot" ? "normal" : "screen" }}
          {...imageGuardProps()}
        />
      </div>

      {/* Top glass bar — tags */}
      <div
        className="absolute top-0 left-0 right-0 flex flex-col items-start gap-3 px-5 py-4 xl:flex-row xl:items-center xl:justify-between"
        style={{
          background: "linear-gradient(to bottom, rgba(10,10,12,0.85) 0%, transparent 100%)",
        }}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-sm text-caption border border-white/10 text-white/50 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          {work.company && (
            <span className="text-white/60 text-caption font-medium">{work.company}</span>
          )}
          <span className="text-white/30 text-caption">{work.date}</span>
        </div>
      </div>

      {/* Bottom glass bar — title + description */}
      <div
        className="absolute bottom-0 left-0 right-0 px-5 py-4"
        style={{
          background: "linear-gradient(to top, rgba(8,8,10,0.95) 0%, rgba(8,8,10,0.6) 50%, transparent 100%)",
        }}
      >
        <h3 className="text-ink text-body font-semibold leading-snug tracking-tight">
          {work.title}
          <span className="ml-1.5 text-support opacity-0 transition-opacity group-hover:opacity-50">
            {work.external ? "↗" : "→"}
          </span>
        </h3>
        <p className="text-ink-subtle text-caption mt-0.5 leading-relaxed">{work.description}</p>

      </div>
    </div>
  );

  return (
    <div className="w-full h-[380px] sm:h-full">
      {work.external ? (
        <a href={work.url} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
          {inner}
        </a>
      ) : (
        <Link
          href={`/work/${work.slug}`}
          className="block w-full h-full"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            exitTo(`/work/${work.slug}`);
          }}
        >
          {inner}
        </Link>
      )}
    </div>
  );
}

export function StackedWorks() {
  const topRow = worksData.slice(0, 2);
  const rest = worksData.slice(2);

  return (
    <section id="selected-works" className="py-14 px-6">
      <div className="max-w-[1280px] mx-auto">
        <p className="mb-6 text-ink-subtle text-caption font-medium tracking-eyebrow">
          Featured projects
        </p>

        <div className="grid grid-cols-1 gap-3 sm:hidden">
          {worksData.map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </div>

        <div className="hidden sm:block space-y-3">
          <div className="grid grid-cols-2 gap-3 h-[390px] lg:h-[420px]">
            {topRow.map((work) => (
              <WorkCard key={work.slug} work={work} />
            ))}
          </div>

          {rest.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {rest.map((work) => (
                <div key={work.slug} className="h-[390px] lg:h-[420px]">
                  <WorkCard work={work} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
