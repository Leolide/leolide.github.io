"use client";

import { useEffect, useRef, useState } from "react";

type Chapter = { number: string; id: string; feature: string };

export function AutopilotChapterNav({ chapters }: { chapters: Chapter[] }) {
  const navRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? "");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const first = document.getElementById(chapters[0]?.id);
      const article = first?.closest("article");
      if (!first || !article) return;

      const viewportHeight = window.innerHeight;
      setVisible(
        first.getBoundingClientRect().top < viewportHeight * 0.75 &&
          article.getBoundingClientRect().bottom > viewportHeight * 0.35,
      );

      const current = [...chapters]
        .reverse()
        .find(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= viewportHeight * 0.4);
      setActiveId(current?.id ?? chapters[0].id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [chapters]);

  useEffect(() => {
    navRef.current?.querySelector('[aria-current="location"]')?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [activeId]);

  const compactLabels: Record<string, string> = {
    workbench: "Workbench",
    graph: "Graph",
    timeline: "Timeline",
    events: "Events",
  };

  return (
    <div
      className={`fixed left-1/2 z-40 w-max max-w-[calc(100vw-24px)] -translate-x-1/2 transition-[opacity,transform] duration-200 motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      style={{ bottom: "max(12px, env(safe-area-inset-bottom))" }}
      aria-hidden={!visible}
      inert={!visible}
    >
      <nav
        ref={navRef}
        aria-label="Case study chapters"
        className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg border border-white/10 bg-[#171719]/95 p-1 shadow-[0_10px_28px_rgba(0,0,0,0.4)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {chapters.map((chapter) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            aria-label={`${chapter.number} ${chapter.feature}`}
            aria-current={activeId === chapter.id ? "location" : undefined}
            className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-2.5 py-1.5 text-[12px] leading-4 transition-colors ${activeId === chapter.id ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/[0.07] hover:text-white"}`}
          >
            {compactLabels[chapter.id] ?? chapter.feature}
          </a>
        ))}
      </nav>
    </div>
  );
}
