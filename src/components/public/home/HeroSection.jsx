"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, PlayCircle, GraduationCap } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import siteConfig from "@/config/siteConfig";
import VideoEmbedCard from "@/components/common/VideoEmbedCard";

export default function HeroSection({ hero }) {
  const data = {
    ...siteConfig.defaults.hero,
    ...(hero || {}),
  };

  const highlights =
    Array.isArray(data.trustHighlights) && data.trustHighlights.length > 0
      ? data.trustHighlights
      : siteConfig.defaults.hero.trustHighlights;

  const hasIntroVideo = Boolean(data.introVideoEmbedUrl);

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

      <div className={`${siteConfig.layout.container} py-12 sm:py-16 lg:py-20`}>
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
                <span>{data.primaryCtaLabel || "Watch Free Classes"}</span>
              </Link>

              <a
                href={data.secondaryCtaHref || siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-brand-navy-hover/70 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-brand-navy-hover"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{data.secondaryCtaLabel || "Enroll via WhatsApp"}</span>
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
                  title={`${siteConfig.academyName} Intro — ${data.instructorName}`}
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
                      alt={siteConfig.academyName}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-red/20 px-3 py-1 text-xs font-semibold text-white">
                    <GraduationCap className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                    <span>Academy Intro Video</span>
                  </span>
                  <h2 className="mt-3 text-lg font-bold text-white sm:text-xl">
                    {data.instructorName}
                  </h2>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-white/75 sm:text-sm">
                    {data.instructorRole} · Watch how our Bengali-to-English IELTS
                    method prepares you step by step for Band 6.5+.
                  </p>
                </div>
              )}

              {/* Compact Instructor Bar under Video */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-0.5 text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-red" />
                  <span className="font-semibold text-white">
                    {data.instructorName}
                  </span>
                  <span className="text-white/60">· {data.instructorRole}</span>
                </div>
                <span className="font-medium text-white/70">
                  WhatsApp: {siteConfig.contact.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
