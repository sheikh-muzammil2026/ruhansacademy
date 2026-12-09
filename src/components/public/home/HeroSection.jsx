"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, PlayCircle, GraduationCap } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import siteConfig from "@/config/siteConfig";
import VideoEmbedCard from "@/components/common/VideoEmbedCard";
import { useLanguage } from "@/context/LanguageContext";

function buildDefaultHero(t) {
  return {
    badgeText: t(
      "IELTS & Spoken English · Taught in Clear Bengali",
      "আইইএলটিএস ও স্পোকেন ইংলিশ · সহজ ও স্পষ্ট বাংলায়"
    ),
    heading: t(
      "Structured IELTS Band 6.5+ & Spoken English With Mehedi Alam Ruhan",
      "মেহেদী আলম রুহানের সাথে গোছানো আইইএলটিএস ব্যান্ড ৬.৫+ ও স্পোকেন ইংলিশ"
    ),
    subheading: t(
      "Learn IELTS Writing, Speaking, Reading, Listening, and everyday Spoken English step by step in clear Bengali—built specifically for Bangladeshi students.",
      "আইইএলটিএস রাইটিং, স্পিকিং, রিডিং, লিসেনিং এবং দৈনন্দিন স্পোকেন ইংলিশ শিখুন ধাপে ধাপে সহজ বাংলায়—বাংলাদেশের শিক্ষার্থীদের জন্য বিশেষভাবে সাজানো।"
    ),
    instructorName: t("Mehedi Alam Ruhan", "মেহেদী আলম রুহান"),
    instructorRole: t(
      "Founder & Lead IELTS Instructor",
      "প্রতিষ্ঠাতা ও প্রধান আইইএলটিএস প্রশিক্ষক"
    ),
    primaryCtaLabel: t("Watch Free Classes", "ফ্রি ক্লাস দেখুন"),
    primaryCtaHref: "#courses",
    secondaryCtaLabel: t("Enroll via WhatsApp", "হোয়াটসঅ্যাপে ভর্তি হন"),
    secondaryCtaHref: siteConfig.contact.whatsappHref,
    trustHighlights: [
      t(
        "Clear Bengali-to-English explanations for every rule",
        "প্রতিটি নিয়মের সহজ বাংলা-থেকে-ইংরেজি ব্যাখ্যা"
      ),
      t(
        "Practical IELTS Writing Task 1 & 2 structures",
        "বাস্তবসম্মত আইইএলটিএস রাইটিং টাস্ক ১ ও ২ স্ট্রাকচার"
      ),
      t(
        "Direct speaking practice & feedback with Ruhan",
        "রুহান স্যারের সরাসরি স্পিকিং প্র্যাকটিস ও ফিডব্যাক"
      ),
    ],
    introVideoUrl: "",
    introVideoId: "",
    introVideoEmbedUrl: "",
    introVideoThumbnail: "",
    introVideoTitle: "",
    introVideoCaption: "",
    showIntroVideo: true,
  };
}

export default function HeroSection({ hero }) {
  const { t } = useLanguage();
  const defaultHero = buildDefaultHero(t);
  const academyName = t(siteConfig.academyName, siteConfig.academyNameBn);

  const nonEmptyOverrides = Object.fromEntries(
    Object.entries(hero || {}).filter(([, value]) => {
      if (value === undefined || value === null) return false;
      if (typeof value === "string") return value.trim().length > 0;
      return true;
    })
  );

  const data = {
    ...defaultHero,
    ...nonEmptyOverrides,
  };

  const highlights =
    Array.isArray(data.trustHighlights) && data.trustHighlights.length > 0
      ? data.trustHighlights
      : defaultHero.trustHighlights;

  const hasIntroVideo =
    data.showIntroVideo !== false && Boolean(data.introVideoEmbedUrl);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-brand-navy text-white"
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-red/10 blur-3xl"
      />

      <div className="site-container py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Authoritative Intro & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-brand-navy-hover/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/95">
              <span className="h-2 w-2 rounded-full bg-brand-red" />
              <span>{data.badgeText}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              {data.heading}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {data.subheading}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={data.primaryCtaHref || "#courses"}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-hover"
              >
                <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{data.primaryCtaLabel || defaultHero.primaryCtaLabel}</span>
              </Link>

              <a
                href={data.secondaryCtaHref || siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-brand-navy-hover/70 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-brand-navy-hover"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {data.secondaryCtaLabel || defaultHero.secondaryCtaLabel}
                </span>
              </a>
            </div>

            {/* Trust Highlights */}
            <ul className="mt-7 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-6 sm:grid-cols-1">
              {highlights.map((item, idx) => (
                <li
                  key={`${item}-${idx}`}
                  className="flex items-start gap-2.5 text-sm text-white/85"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Responsive 16:9 Academy Intro Video Frame */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-brand-navy-hover/50 p-2.5 shadow-2xl sm:p-3">
              {hasIntroVideo ? (
                <VideoEmbedCard
                  title={
                    data.introVideoTitle ||
                    `${academyName} — ${data.instructorName}`
                  }
                  platform="youtube"
                  embedUrl={data.introVideoEmbedUrl}
                  thumbnailUrl={data.introVideoThumbnail}
                  roundedClass="rounded-xl"
                />
              ) : (
                <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-brand-navy via-brand-navy-hover to-brand-navy p-6 text-center">
                  <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-white/20 shadow-md">
                    <Image
                      src={siteConfig.logoPath}
                      alt={academyName}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-red/20 px-3 py-1 text-xs font-semibold text-white">
                    <GraduationCap
                      className="h-3.5 w-3.5 text-brand-red"
                      aria-hidden="true"
                    />
                    <span>
                      {t("Academy Intro Video", "একাডেমি পরিচিতি ভিডিও")}
                    </span>
                  </span>
                  <h2 className="mt-3 text-lg font-bold text-white sm:text-xl">
                    {data.instructorName}
                  </h2>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-white/75 sm:text-sm">
                    {data.instructorRole} ·{" "}
                    {t(
                      "Watch how our step-by-step Bengali-to-English method prepares you for Band 6.5+ and confident everyday speaking.",
                      "দেখুন কীভাবে আমাদের ধাপে ধাপে বাংলা-থেকে-ইংরেজি পদ্ধতি আপনাকে ব্যান্ড ৬.৫+ এবং আত্মবিশ্বাসী স্পোকেন ইংলিশের জন্য প্রস্তুত করে।"
                    )}
                  </p>
                </div>
              )}

              {/* Compact Instructor / Video Caption Bar */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-0.5 text-xs text-white/80">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-brand-red" />
                    <span className="truncate font-semibold text-white">
                      {hasIntroVideo && data.introVideoTitle
                        ? data.introVideoTitle
                        : data.instructorName}
                    </span>
                    <span className="truncate text-white/60">
                      ·{" "}
                      {hasIntroVideo && data.introVideoCaption
                        ? data.introVideoCaption
                        : data.instructorRole}
                    </span>
                  </div>
                </div>
                <span className="font-medium text-white/70">
                  {t("WhatsApp", "হোয়াটসঅ্যাপ")}:{" "}
                  {siteConfig.contact.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
