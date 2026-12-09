"use client";

import { useMemo, useState } from "react";
import { BookOpen, ExternalLink, Video, ListVideo } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import siteConfig from "@/config/siteConfig";
import VideoEmbedCard from "@/components/common/VideoEmbedCard";
import { useLanguage } from "@/context/LanguageContext";

const DEFAULT_CATEGORIES = [
  {
    _id: "default-writing",
    name: "IELTS Writing",
    nameBn: "আইইএলটিএস রাইটিং",
    slug: "ielts-writing",
  },
  {
    _id: "default-speaking",
    name: "IELTS Speaking",
    nameBn: "আইইএলটিএস স্পিকিং",
    slug: "ielts-speaking",
  },
  {
    _id: "default-spoken",
    name: "Spoken English",
    nameBn: "স্পোকেন ইংলিশ",
    slug: "spoken-english",
  },
  {
    _id: "default-grammar",
    name: "Academic Grammar",
    nameBn: "একাডেমিক গ্রামার",
    slug: "academic-grammar",
  },
];

export default function CoursesSection({ categories = [], videos = [] }) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");

  const normalizedCategories = useMemo(() => {
    return Array.isArray(categories) && categories.length > 0
      ? categories
      : DEFAULT_CATEGORIES;
  }, [categories]);

  const safeVideos = useMemo(() => {
    return Array.isArray(videos) ? videos : [];
  }, [videos]);

  const filteredVideos = useMemo(() => {
    if (activeCategory === "all") return safeVideos;
    return safeVideos.filter((video) => {
      const catSlug = video?.category?.slug;
      const catId = String(video?.categoryId || video?.category?._id || "");
      return catSlug === activeCategory || catId === activeCategory;
    });
  }, [safeVideos, activeCategory]);

  const countBySlug = useMemo(() => {
    const counts = { all: safeVideos.length };
    for (const cat of normalizedCategories) {
      counts[cat.slug] = safeVideos.filter(
        (v) =>
          v?.category?.slug === cat.slug ||
          String(v?.categoryId || "") === String(cat._id || "")
      ).length;
    }
    return counts;
  }, [normalizedCategories, safeVideos]);

  return (
    <section id="courses" className="site-section bg-bg-light">
      <div className="site-container">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t("Category-Wise Video Classes", "ক্যাটাগরি-ভিত্তিক ভিডিও ক্লাস")}
              </span>
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
              {t(
                "Learn IELTS & Spoken English Module by Module",
                "মডিউল অনুযায়ী আইইএলটিএস ও স্পোকেন ইংলিশ শিখুন"
              )}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
              {t(
                "Pick a topic below and watch full lessons directly from YouTube and Facebook—taught step by step by Mehedi Alam Ruhan.",
                "নিচের যেকোনো বিষয় বেছে নিন এবং ইউটিউব ও ফেসবুক থেকে সরাসরি পূর্ণাঙ্গ ক্লাস দেখুন—মেহেদী আলম রুহানের ধাপে ধাপে নির্দেশনায়।"
              )}
            </p>
          </div>

          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-border-mist bg-bg-soft px-4 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-navy hover:text-white md:self-auto"
          >
            <FaWhatsapp className="h-4 w-4 text-brand-red" aria-hidden="true" />
            <span>
              {t("Ask About Live Batches", "লাইভ ব্যাচ সম্পর্কে জানুন")}
            </span>
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t("Course Categories", "কোর্স ক্যাটাগরি")}
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
              activeCategory === "all"
                ? "border-brand-navy bg-brand-navy text-white shadow-xs"
                : "border-border-mist bg-bg-light text-text-primary hover:border-brand-navy hover:text-brand-navy"
            }`}
          >
            <span>{t("All Classes", "সব ক্লাস")}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeCategory === "all"
                  ? "bg-white/15 text-white"
                  : "bg-bg-soft text-text-muted"
              }`}
            >
              {countBySlug.all}
            </span>
          </button>

          {normalizedCategories.map((category) => {
            const isActive = activeCategory === category.slug;
            const count = countBySlug[category.slug] || 0;
            return (
              <button
                key={category._id || category.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.slug)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-brand-navy bg-brand-navy text-white shadow-xs"
                    : "border-border-mist bg-bg-light text-text-primary hover:border-brand-navy hover:text-brand-navy"
                }`}
              >
                <span>{t(category.name, category.nameBn)}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-bg-soft text-text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Course Video Cards Grid */}
        {filteredVideos.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video) => (
              <article
                key={video._id || video.sourceUrl}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-border-mist bg-bg-light shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="p-2.5 pb-0">
                  <VideoEmbedCard
                    title={video.title}
                    platform={video.platform}
                    embedUrl={video.embedUrl}
                    thumbnailUrl={video.thumbnailUrl}
                    durationLabel={video.durationLabel}
                    roundedClass="rounded-lg"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-md bg-bg-soft px-2.5 py-1 text-xs font-semibold text-brand-navy">
                        {video.category?.name ||
                          t("Course Lesson", "কোর্স লেসন")}
                      </span>
                      {video.isPlaylist && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-brand-red/10 px-2 py-1 text-[11px] font-semibold text-brand-red">
                          <ListVideo className="h-3 w-3" aria-hidden="true" />
                          <span>{t("Playlist", "প্লেলিস্ট")}</span>
                        </span>
                      )}
                    </div>
                    <a
                      href={video.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-text-muted transition-colors hover:text-brand-red"
                    >
                      <span>{t("Open link", "লিংক খুলুন")}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-text-primary">
                    {video.title}
                  </h3>

                  {video.description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">
                      {video.description}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-border-mist bg-bg-soft px-6 py-14 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy">
              <Video className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-bold text-text-primary">
              {t(
                "Classes in this category are being updated",
                "এই ক্যাটাগরির ক্লাসগুলো আপডেট করা হচ্ছে"
              )}
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-text-muted">
              {t(
                "New video lessons are published regularly from the academy portal. Reach out on WhatsApp for live batch schedules.",
                "একাডেমি পোর্টাল থেকে নিয়মিত নতুন ভিডিও ক্লাস প্রকাশ করা হয়। লাইভ ব্যাচের সময়সূচী জানতে হোয়াটসঅ্যাপে যোগাযোগ করুন।"
              )}
            </p>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>
                {t("WhatsApp", "হোয়াটসঅ্যাপ")}{" "}
                {siteConfig.contact.whatsappDisplay}
              </span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
