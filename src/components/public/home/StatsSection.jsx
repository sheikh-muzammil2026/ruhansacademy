"use client";

import { getStatIconComponent } from "@/lib/statIcons";

const DEFAULT_STATS = [
  {
    id: "default-stat-1",
    label: "Band 6.5+ Achievers",
    value: "450+",
    sublabel: "Verified IELTS scores",
    icon: "award",
    order: 1,
  },
  {
    id: "default-stat-2",
    label: "Active Students",
    value: "2,800+",
    sublabel: "Bangladesh & overseas",
    icon: "users",
    order: 2,
  },
  {
    id: "default-stat-3",
    label: "Video Lessons",
    value: "180+",
    sublabel: "IELTS & Spoken modules",
    icon: "video",
    order: 3,
  },
  {
    id: "default-stat-4",
    label: "Batches Completed",
    value: "45+",
    sublabel: "Small-group coaching",
    icon: "graduationCap",
    order: 4,
  },
];

const STATS_ARIA_LABEL = "Academy Highlights & Key Metrics";

export default function StatsSection({ stats }) {
  const items =
    Array.isArray(stats) && stats.length > 0 ? stats : DEFAULT_STATS;

  const gridColsClass =
    items.length === 1
      ? "grid-cols-1"
      : items.length === 2
        ? "grid-cols-2"
        : items.length === 3
          ? "grid-cols-1 sm:grid-cols-3 lg:divide-x lg:divide-white/15"
          : "grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/15";

  return (
    <section
      aria-label={STATS_ARIA_LABEL}
      className="border-y border-white/10 bg-brand-navy text-white"
    >
      <div className="site-container py-10 sm:py-12">
        <div className={`grid gap-6 lg:gap-0 ${gridColsClass}`}>
          {items.map((stat, index) => {
            const StatIcon = getStatIconComponent(stat.icon);
            return (
              <div
                key={stat.id || `${stat.label}-${index}`}
                className="flex flex-col items-start px-2 sm:px-6 lg:items-center lg:text-center"
              >
                <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-brand-navy-hover text-brand-red">
                  <StatIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white/95">
                  {stat.label}
                </p>
                {stat.sublabel && (
                  <p className="mt-0.5 text-xs text-white/65">{stat.sublabel}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
