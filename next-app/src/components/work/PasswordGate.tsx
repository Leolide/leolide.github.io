"use client";

import { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";
import { CaseStudySlides } from "@/components/work/CaseStudySlides";
import { CaseStudyNarrative } from "@/components/work/CaseStudyNarrative";
import { AutopilotCaseStudy } from "@/components/work/AutopilotCaseStudy";
import { OsdkCaseStudy } from "@/components/work/OsdkCaseStudy";
import { AgentStackCaseStudy } from "@/components/work/AgentStackCaseStudy";
import { ProtectedImage } from "@/components/ui/protected-image";
import { caseStudyNarrative } from "@/content/case-study-narrative";
import worksPro from "@/content/works-pro.json";

const CORRECT_PASSWORD = "lide2026";

function subscribeToAccess(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function getServerAccess() {
  return false;
}

export function PasswordGate({ slug }: { slug: string }) {
  const work = worksPro.find((item) => item.slug === slug);
  const isNdaCaseStudy = ["autopilot", "agent-stack", "osdk-component-library"].includes(slug);
  const accent = work?.accent ?? "140,140,160";
  const storageKey = `unlocked:${slug}`;
  const [justUnlocked, setJustUnlocked] = useState(false);
  const storedAccess = useSyncExternalStore(
    subscribeToAccess,
    () =>
      (window.location.hostname === "127.0.0.1" && new URLSearchParams(window.location.search).get("preview") === "1") ||
      window.localStorage.getItem(storageKey) === "1",
    getServerAccess,
  );
  const unlocked = justUnlocked || storedAccess;
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value === CORRECT_PASSWORD) {
      localStorage.setItem(storageKey, "1");
      setJustUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setValue("");
    }
  }

  return (
    <>
      <div
        className="mb-8 overflow-hidden rounded-xl border border-white/[0.07]"
        style={{ background: `radial-gradient(ellipse at 50% -10%, rgba(${accent},0.14), transparent 62%), linear-gradient(180deg, #121214 0%, #08080a 100%)` }}
      >
        <div className={slug === "autopilot" ? "relative h-[290px] sm:h-[450px] lg:h-[500px]" : "relative h-[220px] sm:h-[300px]"}>
          {work?.coverImage && (
            <div className={`absolute inset-0 flex items-center justify-center ${slug === "autopilot" ? "px-3 py-4 sm:px-6 sm:py-7" : "px-7 py-7 sm:px-14 sm:py-10"}`}>
              <ProtectedImage
                src={work.coverImage}
                alt={work.biggerHeading}
                wrapperClassName="relative h-full w-full"
                className={slug === "autopilot" ? "h-full w-full object-contain" : "h-full w-full object-contain opacity-90 sm:scale-[1.2]"}
                style={{ filter: "drop-shadow(0 10px 35px rgba(0,0,0,0.45))" }}
              />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,8,10,0.35) 0%, transparent 30%, rgba(0,0,0,0.2) 100%)" }} />
          {!unlocked && (
            <span className="absolute left-5 top-5 rounded-sm border border-white/15 bg-black/45 px-2 py-1 text-caption font-medium uppercase tracking-eyebrow text-white/70 sm:left-6 sm:top-6">
              {isNdaCaseStudy ? "Under NDA" : "Private case study"}
            </span>
          )}
        </div>

        {!unlocked && (
          <div className="grid gap-5 border-t border-white/[0.06] bg-[#09090b] px-5 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(320px,1.15fr)] sm:items-end sm:px-6 sm:py-6">
            <div>
              <h2 className="text-section font-semibold leading-tight tracking-tight text-ink">Continue reading</h2>
              <p className="mt-1.5 text-support leading-5 text-ink-subtle">
                {isNdaCaseStudy
                  ? "This case study includes confidential work. Enter the password to continue."
                  : "Enter the password to view the full case study."}
              </p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor={`case-password-${slug}`} className="sr-only">Password</label>
                <input
                  id={`case-password-${slug}`}
                  type="password"
                  value={value}
                  onChange={(e) => { setValue(e.target.value); setError(false); }}
                  placeholder="Password"
                  aria-invalid={error}
                  aria-describedby={error ? `case-password-error-${slug}` : undefined}
                  className={`h-10 min-w-0 flex-1 rounded-md border bg-black/70 px-3 text-body text-ink placeholder:text-ink-tertiary outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${error ? "border-red-500/70" : "border-white/10"}`}
                  autoComplete="current-password"
                />
                <button
                  type="submit"
                  disabled={!value}
                  className="flex h-10 items-center justify-center rounded-md bg-ink px-4 text-support font-medium text-canvas transition-colors duration-150 hover:bg-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-white/[0.08] disabled:text-ink-tertiary"
                >
                  Unlock <span className="ml-2" aria-hidden="true">→</span>
                </button>
              </div>
              {error && <p id={`case-password-error-${slug}`} role="alert" className="mt-2 text-caption text-red-400">Incorrect password. Please try again.</p>}
            </form>
          </div>
        )}
      </div>

      {unlocked && (
        slug === "autopilot" ? <AutopilotCaseStudy /> :
        slug === "osdk-component-library" ? <OsdkCaseStudy /> :
        slug === "agent-stack" ? <AgentStackCaseStudy /> :
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE_OUT }}>
          {caseStudyNarrative[slug] ? <CaseStudyNarrative slug={slug} /> : <CaseStudySlides slug={slug} />}
        </motion.div>
      )}
    </>
  );
}
