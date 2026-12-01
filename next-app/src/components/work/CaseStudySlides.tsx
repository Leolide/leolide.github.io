import { caseStudySlides } from "@/content/case-studies";
import { ProtectedImage } from "@/components/ui/protected-image";

export function CaseStudySlides({ slug }: { slug: string }) {
  const slides = caseStudySlides[slug];

  if (!slides?.length) {
    return (
      <div className="rounded-xl border border-hairline bg-surface-1 p-8 text-center">
        <p className="text-ink-subtle text-support">Full content coming soon.</p>
      </div>
    );
  }

  return (
    // Slides are light-mode Figma exports — one dark mat around the whole
    // set plus a slight brightness/contrast trim keeps them from glaring
    // against the page instead of sitting edge-to-edge at full brightness.
    <div className="rounded-xl border border-hairline bg-surface-1 p-3 sm:p-5">
      <div className="rounded-md overflow-hidden">
        {slides.map((slide) => (
          <ProtectedImage
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={slide.width}
            height={slide.height}
            wrapperClassName="relative block"
            className="w-full h-auto block"
            style={{ filter: "brightness(0.94) contrast(0.96) saturate(0.96)" }}
          />
        ))}
      </div>
    </div>
  );
}
