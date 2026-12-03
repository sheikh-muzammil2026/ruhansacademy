"use client";

import { useRef } from "react";
import Link from "next/link";
import { useReactToPrint } from "react-to-print";
import {
  Video,
  FolderKanban,
  MessageSquareQuote,
  Images,
  Printer,
  ArrowRight,
  SlidersHorizontal,
  CheckCircle2,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";

export default function AdminOverview({
  settings,
  courses,
  testimonials = [],
  gallery = [],
}) {
  const printRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: "Ruhans-Academy-Content-Report",
  });

  const categories = courses?.categories || [];
  const videos = courses?.videos || [];
  const stats = settings?.stats || siteConfig.defaults.stats;
  const hero = settings?.hero || siteConfig.defaults.hero;

  const summaryCards = [
    {
      label: "Course Categories",
      value: categories.length,
      href: "/admin/courses",
      icon: FolderKanban,
    },
    {
      label: "Course Videos",
      value: videos.length,
      href: "/admin/courses",
      icon: Video,
    },
    {
      label: "Student Testimonials",
      value: testimonials.length,
      href: "/admin/testimonials",
      icon: MessageSquareQuote,
    },
    {
      label: "Gallery Items",
      value: gallery.length,
      href: "/admin/gallery",
      icon: Images,
    },
  ];

  const quickActions = [
    {
      title: "Hero & Stats Settings",
      description:
        "Edit homepage headline, YouTube intro video, CTA links, and the 4 academy metrics.",
      href: "/admin/hero-stats",
      icon: SlidersHorizontal,
    },
    {
      title: "Manage Course Videos",
      description:
        "Create course categories and add YouTube or Facebook video classes.",
      href: "/admin/courses",
      icon: Video,
    },
    {
      title: "Manage Testimonials",
      description:
        "Add, edit, or reorder student band score reviews in the scrolling marquee.",
      href: "/admin/testimonials",
      icon: MessageSquareQuote,
    },
    {
      title: "Upload Gallery Media",
      description:
        "Upload IELTS scorecards, class photos, videos, or attach video links.",
      href: "/admin/gallery",
      icon: Images,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center no-print">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-text-primary">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Control all public content for {siteConfig.academyName} from one place.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-brand-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover sm:self-auto"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Print Summary Report</span>
        </button>
      </div>

      {/* Printable Academy Summary Container */}
      <div ref={printRef} className="space-y-6">
        {/* Print-only Header */}
        <div className="hidden border-b-2 border-brand-navy pb-4 print:block">
          <h2 className="text-xl font-extrabold text-brand-navy">
            {siteConfig.academyName} — Content &amp; Results Summary
          </h2>
          <p className="mt-1 text-xs text-text-muted">
            Lead Instructor: {siteConfig.instructor.name} · Contact:{" "}
            {siteConfig.contact.phoneDisplay}
          </p>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                href={card.href}
                className="group flex items-center justify-between rounded-xl border border-border-mist bg-bg-light p-5 shadow-xs transition-colors hover:border-brand-navy"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    {card.label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-brand-navy">
                    {card.value}
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-bg-soft text-brand-red transition-colors group-hover:bg-brand-navy group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Homepage Status Snapshot */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-7">
            <h2 className="text-base font-bold text-text-primary">
              Active Homepage Configuration
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex flex-col gap-0.5 border-b border-border-mist pb-3">
                <dt className="text-xs font-semibold uppercase text-text-muted">
                  Hero Headline
                </dt>
                <dd className="font-semibold text-text-primary">{hero.heading}</dd>
              </div>
              <div className="flex flex-col gap-0.5 border-b border-border-mist pb-3">
                <dt className="text-xs font-semibold uppercase text-text-muted">
                  Hero Intro YouTube Video
                </dt>
                <dd className="flex items-center gap-2 text-text-primary">
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${
                      hero.introVideoUrl ? "text-brand-navy" : "text-text-muted"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    {hero.introVideoUrl ||
                      "Not set yet (showing branded academy placeholder)"}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase text-text-muted">
                  Published Public Metrics
                </dt>
                <dd className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {stats.map((stat, idx) => (
                    <div
                      key={`${stat.label}-${idx}`}
                      className="rounded-lg border border-border-mist bg-bg-soft p-3"
                    >
                      <p className="text-lg font-extrabold text-brand-navy">
                        {stat.value}
                      </p>
                      <p className="text-xs text-text-muted">{stat.label}</p>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-border-mist bg-bg-light p-6 shadow-xs lg:col-span-5">
            <h2 className="text-base font-bold text-text-primary">
              Recent Student Reviews
            </h2>
            {testimonials.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {testimonials.slice(0, 4).map((item) => (
                  <li
                    key={item._id}
                    className="rounded-lg border border-border-mist bg-bg-soft p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-text-primary">
                        {item.studentName}
                      </span>
                      <span className="rounded-full bg-brand-navy px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {item.courseOrScoreTag}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs text-text-muted">
                      {item.comment}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-text-muted">
                No student testimonials added yet. Add reviews in the Testimonials
                tab to feed the homepage marquee.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Action Cards (hidden when printing) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 no-print">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.href}
              href={action.href}
              className="group flex items-start justify-between gap-4 rounded-xl border border-border-mist bg-bg-light p-5 shadow-xs transition-all hover:border-brand-navy hover:shadow-sm"
            >
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-text-primary group-hover:text-brand-navy">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-text-muted">
                    {action.description}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-red"
                aria-hidden="true"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
