"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Images,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Film,
  Image as ImageIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const MEDIA_FILTERS = [
  { key: "all", labelEn: "All Media", labelBn: "সব মিডিয়া" },
  { key: "image", labelEn: "Photos", labelBn: "ছবি" },
  { key: "video", labelEn: "Videos", labelBn: "ভিডিও" },
];

export default function GallerySection({ gallery = [] }) {
  const { t } = useLanguage();
  const [mediaFilter, setMediaFilter] = useState("all");
  const [activeIndex, setActiveIndex] = useState(null);

  const safeGallery = useMemo(() => {
    return Array.isArray(gallery) ? gallery : [];
  }, [gallery]);

  const filteredItems = useMemo(() => {
    if (mediaFilter === "all") return safeGallery;
    return safeGallery.filter((item) => item.mediaType === mediaFilter);
  }, [safeGallery, mediaFilter]);

  const activeItem =
    activeIndex !== null && filteredItems[activeIndex]
      ? filteredItems[activeIndex]
      : null;

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, filteredItems.length]);

  const hasImages = safeGallery.some((i) => i.mediaType === "image");
  const hasVideos = safeGallery.some((i) => i.mediaType === "video");

  return (
    <section id="gallery" className="site-section bg-bg-light">
      <div className="site-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
              <Images className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("Academy Gallery", "একাডেমি গ্যালারি")}</span>
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
              {t(
                "Scorecards, Live Class Moments & Milestones",
                "স্কোরকার্ড, লাইভ ক্লাসের মুহূর্ত ও সাফল্য"
              )}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
              {t(
                "Browse verified score reports, student achievements, and class clips from our academy community.",
                "আমাদের একাডেমি কমিউনিটির যাচাইকৃত স্কোর রিপোর্ট, শিক্ষার্থীদের সাফল্য এবং ক্লাসের মুহূর্তগুলো দেখুন।"
              )}
            </p>
          </div>

          {safeGallery.length > 0 && hasImages && hasVideos && (
            <div className="flex items-center gap-2">
              {MEDIA_FILTERS.map((tab) => {
                const isSelected = mediaFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setMediaFilter(tab.key);
                      setActiveIndex(null);
                    }}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-brand-navy bg-brand-navy text-white"
                        : "border-border-mist bg-bg-light text-text-primary hover:border-brand-navy"
                    }`}
                  >
                    {t(tab.labelEn, tab.labelBn)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Uniform-height Media Grid */}
        {filteredItems.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => {
              const isVideo = item.mediaType === "video";
              const previewImage = item.thumbnailUrl || (!isVideo ? item.mediaUrl : "");

              return (
                <button
                  key={item._id || `${item.title}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border-mist bg-bg-light text-left shadow-xs transition-all hover:border-brand-navy/35 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-navy">
                    {previewImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={previewImage}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-brand-navy via-brand-navy-hover to-brand-navy text-white/80">
                        <Film className="h-8 w-8 text-brand-red" aria-hidden="true" />
                        <span className="mt-2 text-xs font-medium">
                          {t("Video Clip", "ভিডিও ক্লিপ")}
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-transparent to-transparent" />

                    {/* Media Tag Badge */}
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-brand-navy/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      {isVideo ? (
                        <Film className="h-3 w-3 text-brand-red" aria-hidden="true" />
                      ) : (
                        <ImageIcon className="h-3 w-3 text-brand-red" aria-hidden="true" />
                      )}
                      <span>
                        {item.tag ||
                          (isVideo ? t("Video", "ভিডিও") : t("Photo", "ছবি"))}
                      </span>
                    </span>

                    {/* Center Video Play or Hover Expand Indicator */}
                    {isVideo ? (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white shadow-lg ring-4 ring-white/20 transition-transform group-hover:scale-110">
                          <Play
                            className="ml-0.5 h-5 w-5 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                    ) : (
                      <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-navy/85 text-white opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-1 text-sm font-bold text-text-primary">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-muted">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-border-mist bg-bg-soft px-6 py-14 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy">
              <Images className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-bold text-text-primary">
              {t("Gallery Highlights Coming Soon", "গ্যালারির ছবি ও ভিডিও শীঘ্রই আসছে")}
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-text-muted">
              {t(
                "Student scorecards, class photos, and video clips published from the Admin Dashboard will appear here automatically.",
                "অ্যাডমিন ড্যাশবোর্ড থেকে প্রকাশিত শিক্ষার্থীদের স্কোরকার্ড, ক্লাসের ছবি ও ভিডিও ক্লিপ এখানে স্বয়ংক্রিয়ভাবে দেখা যাবে।"
              )}
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-brand-navy shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-white">
              <div className="min-w-0">
                <span className="inline-block rounded bg-brand-red px-2 py-0.5 text-[11px] font-semibold text-white">
                  {activeItem.tag || t("Highlight", "বিশেষ মুহূর্ত")}
                </span>
                <h3 className="mt-1 truncate text-sm font-bold sm:text-base">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={t("Close gallery preview", "গ্যালারি প্রিভিউ বন্ধ করুন")}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-brand-navy-hover text-white transition-colors hover:bg-brand-red"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Media Stage */}
            <div className="relative flex items-center justify-center bg-black/50">
              {activeItem.mediaType === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeItem.mediaUrl}
                  alt={activeItem.title}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              ) : activeItem.sourceType === "external" && activeItem.embedUrl ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={activeItem.embedUrl}
                    title={activeItem.title}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : (
                <video
                  src={activeItem.mediaUrl}
                  controls
                  autoPlay
                  className="max-h-[70vh] w-full bg-black"
                />
              )}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label={t("Previous item", "পূর্ববর্তী আইটেম")}
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-brand-navy/85 text-white shadow-md transition-colors hover:bg-brand-red"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % filteredItems.length)
                    }
                    aria-label={t("Next item", "পরবর্তী আইটেম")}
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-brand-navy/85 text-white shadow-md transition-colors hover:bg-brand-red"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Caption Footer */}
            {activeItem.caption && (
              <div className="border-t border-white/10 px-5 py-3.5 text-sm text-white/80">
                {activeItem.caption}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
