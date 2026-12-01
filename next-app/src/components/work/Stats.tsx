"use client";

import { useEffect, useState } from "react";
import { fetchDownloads, formatPlus, type DownloadPeriod } from "@/lib/npm-downloads";

export type Stat = {
  value: string;
  label: string;
  /** Optional live source; the baked-in `value` is shown until it loads (and if it fails). */
  live?: { package: string; period: string; since?: string };
};

/** Show the actual value immediately, including before live data refreshes. */
export function StatValue({
  value,
  className = "text-ink text-section sm:text-section font-semibold tracking-tight",
}: {
  value: string;
  className?: string;
}) {
  return (
    <div className={`${className} tabular-nums`}>
      {value}
    </div>
  );
}

const PERIODS: DownloadPeriod[] = ["total", "last-month", "last-week"];

/** Shows the baked-in value immediately, then swaps in the live npm number once it arrives. */
function LiveStat({ value, live }: { value: string; live: NonNullable<Stat["live"]> }) {
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const period = PERIODS.find((p) => p === live.period);
    if (!period) return;
    let cancelled = false;
    fetchDownloads(live.package, period, live.since).then((n) => {
      if (!cancelled && n) setCurrent(formatPlus(n));
    });
    return () => {
      cancelled = true;
    };
  }, [live.package, live.period, live.since]);

  return <StatValue value={current} />;
}

/** The three-up number row used by a case study's Outcome and its public headline numbers. */
export function StatGrid({ stats, className = "" }: { stats: Stat[]; className?: string }) {
  return (
    <div className={`grid grid-cols-3 gap-x-6 sm:gap-x-10 border-t border-hairline ${className}`}>
      {stats.map((stat) => (
        <div key={stat.label} className="py-5 pr-4 border-r border-hairline last:border-r-0 last:pr-0">
          {stat.live ? <LiveStat value={stat.value} live={stat.live} /> : <StatValue value={stat.value} />}
          <div className="text-ink-tertiary text-caption mt-1 leading-snug">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
