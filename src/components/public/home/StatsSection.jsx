"use client";

import { getStatIconComponent } from "@/lib/statIcons";
import { useLanguage } from "@/context/LanguageContext";

function buildDefaultStats(t) {
  return [
    {
      id: "default-stat-1",
      label: t("Band 6.5+ Achievers", "ব্যান্ড ৬.৫+ অর্জনকারী"),
      value: "450+",
      sublabel: t("Verified IELTS scores", "যাচাইকৃত আইইএলটিএস স্কোর"),
      icon: "award",
      order: 1,
    },
    {
      id: "default-stat-2",
      label: t("Active Students", "সক্রিয় শিক্ষার্থী"),
      value: "2,800+",
      sublabel: t("Bangladesh & overseas", "বাংলাদেশ ও বিদেশে"),
      icon: "users",
      order: 2,
    },
    {
      id: "default-stat-3",
      label: t("Video Lessons", "ভিডিও লেসন"),
      value: "180+",
      sublabel: t("IELTS & Spoken modules", "আইইএলটিএস ও স্পোকেন মডিউল"),
      icon: "video",
      order: 3,
    },
    {
      id: "default-stat-4",
      label: t("Batches Completed", "সম্পন্ন ব্যাচ"),
      value: "45+",
      sublabel: t("Small-group coaching", "ছোট গ্রুপে নিবিড় প্রশিক্ষণ"),
      icon: "graduationCap",
      order: 4,
    },
  ];
}

export default function StatsSection({ stats }) {
  const { t } = useLanguage();
  const defaultStats = buildDefaultStats(t);
  const items =
    Array.isArray(stats) && stats.length > 0 ? stats : defaultStats;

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
      aria-label={t(
        "Academy Highlights & Key Metrics",
        "একাডেমির অর্জন ও পরিসংখ্যান"
      )}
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
