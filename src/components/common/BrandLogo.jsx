"use client";

import Image from "next/image";
import Link from "next/link";
import siteConfig from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";

export default function BrandLogo({
  href = "/#home",
  variant = "dark",
  showSubtitle = true,
  onClick,
}) {
  const { t } = useLanguage();
  const isDarkSurface = variant === "dark";
  const academyName = t(siteConfig.academyName, siteConfig.academyNameBn);
  const brandSubtitle = t(
    "IELTS & Spoken English",
    "আইইএলটিএস ও স্পোকেন ইংলিশ"
  );

  return (
    <Link
      href={href}
      onClick={onClick}
      className="group inline-flex items-center gap-3 focus:outline-none"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-brand-navy shadow-sm">
        <Image
          src={siteConfig.logoPath}
          alt={`${siteConfig.academyName} ${siteConfig.shortMark} logo`}
          width={40}
          height={40}
          className="h-full w-full object-cover"
          priority
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`text-base font-bold tracking-tight sm:text-lg ${
            isDarkSurface ? "text-white" : "text-brand-navy"
          }`}
        >
          {academyName}
        </span>
        {showSubtitle && (
          <span
            className={`text-[11px] font-medium tracking-wide ${
              isDarkSurface ? "text-white/70" : "text-text-muted"
            }`}
          >
            {brandSubtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
