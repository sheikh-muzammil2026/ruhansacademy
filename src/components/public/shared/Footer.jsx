"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaYoutube } from "react-icons/fa";
import siteConfig from "@/config/siteConfig";
import BrandLogo from "@/components/common/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";

const FOOTER_LINKS = [
  { labelEn: "Home", labelBn: "হোম", href: "#home" },
  { labelEn: "Courses", labelBn: "কোর্সসমূহ", href: "#courses" },
  { labelEn: "Reviews", labelBn: "রিভিউ", href: "#reviews" },
  { labelEn: "Gallery", labelBn: "গ্যালারি", href: "#gallery" },
];

const FALLBACK_COPYRIGHT_YEAR = 2026;
const subscribeNoop = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => FALLBACK_COPYRIGHT_YEAR;

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = useSyncExternalStore(
    subscribeNoop,
    getClientYear,
    getServerYear
  );
  const academyName = t(siteConfig.academyName, siteConfig.academyNameBn);
  const addressDisplay = t(
    siteConfig.address.display,
    siteConfig.address.displayBn
  );
  const hoursDisplay = t(siteConfig.contact.hours, siteConfig.contact.hoursBn);
  const leadInstructorName = t("Mehedi Alam Ruhan", "মেহেদী আলম রুহান");

  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white no-print">
      <div className="site-container py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Academy Overview */}
          <div className="md:col-span-5">
            <BrandLogo href="/#home" variant="dark" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              {t(
                "Step-by-step IELTS and Spoken English coaching led by Mehedi Alam Ruhan, explained clearly in Bengali for students across Bangladesh.",
                "মেহেদী আলম রুহানের নেতৃত্বে ধাপে ধাপে আইইএলটিএস ও স্পোকেন ইংলিশ প্রশিক্ষণ—বাংলাদেশের শিক্ষার্থীদের জন্য সহজ ও স্পষ্ট বাংলায়।"
              )}
            </p>
            <p className="mt-3 text-xs font-medium text-white/60">
              {t("Lead Instructor", "প্রধান প্রশিক্ষক")}:{" "}
              <span className="text-white">{leadInstructorName}</span>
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
              {t("Quick Links", "দ্রুত লিংক")}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <span>{t(item.labelEn, item.labelBn)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Enrollment */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              {t("Admission & Support", "ভর্তি ও সহায়তা")}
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
                  {siteConfig.contact.phoneDisplay}{" "}
                  {t("(Phone & WhatsApp)", "(ফোন ও হোয়াটসঅ্যাপ)")}
                </a>
              </li>
              {siteConfig.contact.email && (
                <li className="flex items-start gap-2.5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <span>{addressDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <span>{hoursDisplay}</span>
              </li>
            </ul>

            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>{t("Message on WhatsApp", "হোয়াটসঅ্যাপে মেসেজ করুন")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>
            &copy; <span suppressHydrationWarning>{currentYear}</span>{" "}
            {academyName}.{" "}
            {t("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।")}
          </p>
          <p>
            {t("IELTS & Spoken English", "আইইএলটিএস ও স্পোকেন ইংলিশ")}{" "}
            {t("Training by", "প্রশিক্ষণে")}{" "}
            <span className="text-white/85">{leadInstructorName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
