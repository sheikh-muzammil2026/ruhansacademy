"use client";

import { useMemo } from "react";
import { Award, Quote, Star } from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

const DEFAULT_TESTIMONIALS = [
  {
    _id: "sample-1",
    studentName: "Tanvir Ahmed",
    courseOrScoreTag: "IELTS Academic · Band 4.5 to 6.5",
    rating: 5,
    avatarUrl: "",
    comment:
      "Before joining Ruhan bhai's batch, Writing Task 2 felt impossible. Breaking down body paragraphs in clear Bengali helped me jump from 4.5 to 6.5 in two months.",
    commentBn:
      "রুহান ভাইয়ের ব্যাচে যোগ দেওয়ার আগে রাইটিং টাস্ক ২ অসম্ভব মনে হতো। সহজ বাংলায় প্যারাগ্রাফের কাঠামো বোঝার ফলে দুই মাসেই ৪.৫ থেকে ৬.৫ ব্যান্ড পেয়েছি।",
  },
  {
    _id: "sample-2",
    studentName: "Nusrat Jahan Mim",
    courseOrScoreTag: "IELTS General · Overall Band 7.0",
    rating: 5,
    avatarUrl: "",
    comment:
      "The mock speaking drills removed my hesitation completely. Every correction was direct, practical, and easy to apply on exam day.",
    commentBn:
      "মক স্পিকিং অনুশীলনগুলো আমার জড়তা পুরোপুরি দূর করেছে। প্রতিটি সংশোধন ছিল সরাসরি, বাস্তবসম্মত এবং পরীক্ষার দিন প্রয়োগ করা সহজ।",
  },
  {
    _id: "sample-3",
    studentName: "Rakibul Hasan",
    courseOrScoreTag: "Spoken English Batch",
    rating: 5,
    avatarUrl: "",
    comment:
      "I understood English before but froze whenever I had to speak. Practicing sentence patterns daily in class gave me real confidence for job interviews.",
    commentBn:
      "আগে ইংরেজি বুঝলেও কথা বলতে গেলে আটকে যেতাম। ক্লাসে প্রতিদিন বাক্যের ধরন অনুশীলন করে চাকরির ইন্টারভিউয়ে দারুণ আত্মবিশ্বাস পেয়েছি।",
  },
  {
    _id: "sample-4",
    studentName: "Farhana Islam",
    courseOrScoreTag: "IELTS Writing & Speaking · Band 6.5",
    rating: 5,
    avatarUrl: "",
    comment:
      "No unnecessary jargon or memorized essays. Ruhan sir teaches how examiners actually grade coherence, grammar accuracy, and pronunciation.",
    commentBn:
      "কোনো মুখস্থ রচনা বা অপ্রয়োজনীয় জটিলতা নেই। রুহান স্যার শেখান পরীক্ষকরা কীভাবে আসলে কোহেরেন্স, গ্রামার ও উচ্চারণ মূল্যায়ন করেন।",
  },
];

function getInitials(name) {
  const parts = String(name || "ST")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function TestimonialCard({ item, academyName, studentSubtitle, t }) {
  const ratingValue = Math.min(
    5,
    Math.max(1, Math.round(Number(item.rating) || 5))
  );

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

        {/* 1-5 Star Rating */}
        <div
          className="mt-3.5 flex items-center gap-1"
          aria-label={`Rated ${ratingValue} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map((starIndex) => (
            <Star
              key={starIndex}
              className={`h-3.5 w-3.5 ${
                starIndex <= ratingValue
                  ? "fill-brand-red text-brand-red"
                  : "text-border-mist"
              }`}
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-text-primary">
          &ldquo;{t(item.comment, item.commentBn)}&rdquo;
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 border-t border-border-mist pt-4">
        {item.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.avatarUrl}
            alt={item.studentName}
            loading="lazy"
            className="h-10 w-10 shrink-0 rounded-full border border-border-mist object-cover"
          />
        ) : (
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-soft text-xs font-bold text-brand-navy">
            {getInitials(item.studentName)}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-text-primary">
            {item.studentName}
          </p>
          <p className="text-xs text-text-muted">
            {academyName} · {studentSubtitle}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection({ testimonials = [] }) {
  const { t } = useLanguage();
  const academyName = t(siteConfig.academyName, siteConfig.academyNameBn);
  const studentSubtitle = t("Verified Student", "যাচাইকৃত শিক্ষার্থী");

  const items = useMemo(() => {
    return Array.isArray(testimonials) && testimonials.length > 0
      ? testimonials
      : DEFAULT_TESTIMONIALS;
  }, [testimonials]);

  // Ensure each marquee half fills wide screens seamlessly
  const baseTrack = useMemo(() => {
    const repeated = [];
    const targetCount = Math.max(items.length, 6);
    while (repeated.length < targetCount) {
      for (const item of items) {
        repeated.push(item);
        if (
          repeated.length >= targetCount &&
          repeated.length % items.length === 0
        ) {
          break;
        }
      }
    }
    return repeated;
  }, [items]);

  return (
    <section id="reviews" className="site-section overflow-hidden bg-bg-soft">
      <div className="site-container">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {t("Student Reviews & Feedback", "শিক্ষার্থীদের রিভিউ ও মতামত")}
            </span>
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
            {t(
              "Real Band Jumps & Student Reviews",
              "বাস্তব ব্যান্ড স্কোর উন্নতি ও শিক্ষার্থীদের রিভিউ"
            )}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
            {t(
              "Hover over any review card to pause the strip and read how students improved their IELTS bands and spoken fluency.",
              "যেকোনো রিভিউ কার্ডের ওপর মাউস রাখলে স্লাইড থেমে যাবে—পড়ে দেখুন কীভাবে শিক্ষার্থীরা তাদের আইইএলটিএস ব্যান্ড ও ইংরেজি বলার দক্ষতা বাড়িয়েছেন।"
            )}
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
                academyName={academyName}
                studentSubtitle={studentSubtitle}
                t={t}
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
                academyName={academyName}
                studentSubtitle={studentSubtitle}
                t={t}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
