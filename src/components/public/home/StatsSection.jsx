"use client";

import siteConfig from "@/config/siteConfig";

export default function StatsSection({ stats }) {
  const items =
    Array.isArray(stats) && stats.length > 0
      ? stats.slice(0, 4)
      : siteConfig.defaults.stats;

  return (
    <section
      aria-label="Ruhans Academy Highlights"
      className="border-y border-white/10 bg-brand-navy text-white"
    >
      <div className={`${siteConfig.layout.container} py-10 sm:py-12`}>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
          {items.map((stat, index) => (
            <div
              key={`${stat.label}-${index}`}
              className="flex flex-col items-start px-2 sm:px-6 lg:items-center lg:text-center"
            >
              <span className="mb-2 h-1 w-8 rounded-full bg-brand-red" />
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
          ))}
        </div>
      </div>
    </section>
  );
}
