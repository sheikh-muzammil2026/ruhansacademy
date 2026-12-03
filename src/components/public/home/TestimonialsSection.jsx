"use client";

import { useMemo } from "react";
import { Award, Quote } from "lucide-react";
import siteConfig from "@/config/siteConfig";

function getInitials(name) {
  const parts = String(name || "ST")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function TestimonialCard({ item }) {
  return (
    <article className="flex w-[310px] shrink-0 flex-col justify-between rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs transition-colors hover:border-brand-navy/35 sm:w-[370px]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-bg-soft text-brand-red">
            <Quote className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-navy px-3 py-1 text-xs font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
            <span>{item.courseOrScoreTag}</span>
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-text-primary">
          &ldquo;{item.comment}&rdquo;
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-border-mist pt-4">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-soft text-xs font-bold text-brand-navy">
          {getInitials(item.studentName)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-text-primary">
            {item.studentName}
          </p>
          <p className="text-xs text-text-muted">Ruhans Academy Student</p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection({ testimonials = [] }) {
  const items = useMemo(() => {
    return Array.isArray(testimonials) && testimonials.length > 0
      ? testimonials
      : siteConfig.defaults.testimonials;
  }, [testimonials]);

  // Ensure each marquee half fills wide screens seamlessly
  const baseTrack = useMemo(() => {
    const repeated = [];
    const targetCount = Math.max(items.length, 6);
    while (repeated.length < targetCount) {
      for (const item of items) {
        repeated.push(item);
        if (repeated.length >= targetCount && repeated.length % items.length === 0) {
          break;
        }
      }
    }
    return repeated;
  }, [items]);

  return (
    <section
      id="results"
      className={`overflow-hidden bg-bg-soft ${siteConfig.layout.sectionPadding}`}
    >
      <div className={siteConfig.layout.container}>
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Student Results &amp; Feedback</span>
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
            Real Band Jumps &amp; Student Reviews
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
            Hover over any review card to pause the strip and read how students
            improved their IELTS bands and spoken fluency.
          </p>
        </div>
      </div>

      {/* Full-bleed Left -> Right Infinite Marquee (pauses on hover) */}
      <div className="ra-marquee-wrapper relative mt-9 w-full overflow-hidden">
        {/* Soft edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bg-soft to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bg-soft to-transparent sm:w-20"
        />

        <div className="ra-marquee-track py-2">
          <div className="flex shrink-0 items-stretch gap-5 pr-5">
            {baseTrack.map((item, idx) => (
              <TestimonialCard
                key={`primary-${item._id || item.studentName}-${idx}`}
                item={item}
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="flex shrink-0 items-stretch gap-5 pr-5"
          >
            {baseTrack.map((item, idx) => (
              <TestimonialCard
                key={`clone-${item._id || item.studentName}-${idx}`}
                item={item}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
