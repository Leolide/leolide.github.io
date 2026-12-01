import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PasswordGate } from "@/components/work/PasswordGate";
import { CaseStudySlides } from "@/components/work/CaseStudySlides";
import { caseStudySlides } from "@/content/case-studies";
import { CaseStudyNarrative } from "@/components/work/CaseStudyNarrative";
import { StatGrid } from "@/components/work/Stats";
import { caseStudyNarrative } from "@/content/case-study-narrative";
import { ProtectedImage } from "@/components/ui/protected-image";
import { BackLink } from "@/components/work/CaseStudyEntrance";
import worksPro from "@/content/works-pro.json";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return worksPro.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = worksPro.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.biggerHeading} | Lide Li`,
    description: work.title,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = worksPro.find((w) => w.slug === slug);
  if (!work) notFound();

  const highlights = work.highlights && (
    <div className="mb-9">
      <p className="text-ink-tertiary text-caption font-medium tracking-eyebrow uppercase mb-5">
        {work.highlights.label ?? "At a glance"}
      </p>
      <StatGrid stats={work.highlights.stats} />
      {work.highlights.source && (
        <a
          href={work.highlights.source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-1 text-caption text-ink-tertiary hover:text-ink transition-colors"
        >
          Source: {work.highlights.source.label} ↗
        </a>
      )}
    </div>
  );

  return (
    <>
      <Navbar back={<BackLink />} />
      <main data-page-content data-page-content-zoom className="case-study-main shrink-0 pb-16 px-6 min-h-screen">
        <div className="max-w-[900px] mx-auto">

          {/* Title */}
          <p className="text-ink-subtle text-caption font-medium tracking-eyebrow uppercase mb-4">
            {work.date}
          </p>
          <h1 className="text-page font-semibold leading-[1.15] tracking-tight text-ink mb-3">
            {work.biggerHeading}
          </h1>
          <p className="text-ink-subtle text-support leading-6 mb-6 max-w-[600px]">
            {work.title}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md text-caption border border-hairline text-ink-subtle"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Info columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 pb-8 border-b border-hairline">
            {work.meta.map((item) => (
              <div key={item.label}>
                <p className="text-ink-tertiary text-caption mb-1">{item.label}</p>
                <p className="text-ink-subtle text-support">{item.value}</p>
              </div>
            ))}
          </div>

          {work.protected ? (
            <>
              <PasswordGate slug={work.slug} />
              {highlights}
            </>
          ) : (
            <>
              <div
                className="relative w-full rounded-xl overflow-hidden mb-8"
                style={{
                  height: "clamp(240px, 34vw, 400px)",
                  background: `radial-gradient(ellipse at 50% -10%, rgba(${work.accent},0.22) 0%, transparent 65%), linear-gradient(180deg, var(--color-surface-2) 0%, var(--color-surface-1) 100%)`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center px-8 py-12">
                  <ProtectedImage
                    src={work.coverImage}
                    alt={work.biggerHeading}
                    wrapperClassName="relative w-full h-full"
                    className="w-full h-full object-contain"
                    style={{ filter: "drop-shadow(0 10px 40px rgba(0,0,0,0.5))" }}
                  />
                </div>
              </div>
              {highlights}
              <CaseStudyNarrative slug={work.slug} />
              {/* Narrated case studies carry their own inline imagery;
                  fall back to the plain slide gallery only when there's no narrative yet. */}
              {!caseStudyNarrative[work.slug] &&
                caseStudySlides[work.slug] && <CaseStudySlides slug={work.slug} />}
            </>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
