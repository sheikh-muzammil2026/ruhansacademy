"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaYoutube } from "react-icons/fa";
import siteConfig from "@/config/siteConfig";
import BrandLogo from "@/components/common/BrandLogo";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
];

const FOOTER_COPY = {
  description:
    "Step-by-step IELTS and Spoken English coaching led by Mehedi Alam Ruhan, explained clearly in Bengali for students across Bangladesh.",
  brandSubtitle: "IELTS & Spoken English",
  leadInstructorName: "Mehedi Alam Ruhan",
  leadInstructorLabel: "Lead Instructor",
  quickLinksTitle: "Quick Links",
  supportTitle: "Admission & Support",
  whatsappCtaLabel: "Message on WhatsApp",
  trainingByLabel: "Training by",
};

export default function Footer() {
  const currentYear = siteConfig.copyrightYear;

  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white no-print">
      <div className="site-container py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Academy Overview */}
          <div className="md:col-span-5">
            <BrandLogo href="/#home" variant="dark" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              {FOOTER_COPY.description}
            </p>
            <p className="mt-3 text-xs font-medium text-white/60">
              {FOOTER_COPY.leadInstructorLabel}:{" "}
              <span className="text-white">{FOOTER_COPY.leadInstructorName}</span>
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.academyName} on Facebook`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-brand-navy-hover/60 text-white transition-colors hover:border-brand-red hover:bg-brand-red"
              >
                <FaFacebookF className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.academyName} on YouTube`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-brand-navy-hover/60 text-white transition-colors hover:border-brand-red hover:bg-brand-red"
              >
                <FaYoutube className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Message ${siteConfig.academyName} on WhatsApp`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-brand-navy-hover/60 text-white transition-colors hover:border-brand-red hover:bg-brand-red"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {FOOTER_COPY.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Enrollment */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {FOOTER_COPY.supportTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.contact.phoneDisplay} (Phone &amp; WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <span>{siteConfig.address.display}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>

            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>{FOOTER_COPY.whatsappCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.academyName}. All rights reserved.
          </p>
          <p>
            {FOOTER_COPY.brandSubtitle} {FOOTER_COPY.trainingByLabel}{" "}
            <span className="text-white/85">{FOOTER_COPY.leadInstructorName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
