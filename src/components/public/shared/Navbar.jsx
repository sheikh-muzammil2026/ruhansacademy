"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  LogIn,
  UserPlus,
  LayoutDashboard,
  LogOut,
  Loader2,
  Languages,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { AUTH_ROUTES } from "@/lib/authConstants";
import BrandLogo from "@/components/common/BrandLogo";
import { logoutAccount } from "@/lib/authApi";
import { useLanguage } from "@/context/LanguageContext";

const NAV_LINKS = [
  { labelEn: "Home", labelBn: "হোম", href: "#home" },
  { labelEn: "Courses", labelBn: "কোর্সসমূহ", href: "#courses" },
  { labelEn: "Reviews", labelBn: "রিভিউ", href: "#reviews" },
  { labelEn: "Gallery", labelBn: "গ্যালারি", href: "#gallery" },
];

export default function Navbar({ user = null }) {
  const router = useRouter();
  const { lang, toggleLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isAuthenticated = Boolean(user);
  const dashboardHref =
    user?.role === "admin" ? AUTH_ROUTES.adminDashboard : AUTH_ROUTES.dashboard;
  const closeMenu = () => setMobileOpen(false);

  const authLabels = {
    login: t("Login", "লগইন"),
    register: t("Register", "নিবন্ধন"),
    dashboard: t("Dashboard", "ড্যাশবোর্ড"),
    logout: t("Logout", "লগআউট"),
    signingOut: t("Signing out...", "লগআউট হচ্ছে..."),
  };

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logoutAccount();
    } catch {
      // Proceed to clear UI state even if session already expired
    } finally {
      setMobileOpen(false);
      setLoggingOut(false);
      router.push(AUTH_ROUTES.login);
      router.refresh();
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-brand-navy/95 backdrop-blur-md no-print">
      <div className="site-container">
        <div className="flex h-16 items-center justify-between gap-2 sm:h-[72px] sm:gap-4">
          {/* Logo wrapper with min-w-0 so institute name never collides with right buttons */}
          <div className="min-w-0 flex-1 overflow-hidden lg:flex-initial">
            <BrandLogo href="/#home" variant="dark" onClick={closeMenu} />
          </div>

          {/* Desktop Anchor Navigation (lg+) */}
          <nav
            aria-label={t("Primary Navigation", "প্রধান নেভিগেশন")}
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-brand-navy-hover hover:text-white"
              >
                {t(item.labelEn, item.labelBn)}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Controls (lg+) */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-white/80 transition-colors hover:bg-brand-navy-hover hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </a>

            {/* Bilingual Toggle (EN | বাং) */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t(
                "Switch language to Bangla",
                "ভাষা ইংরেজিতে পরিবর্তন করুন"
              )}
              title={t("Switch to Bangla", "ইংরেজিতে দেখুন")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-brand-navy-hover/60 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-brand-navy-hover"
            >
              <Languages
                className="h-3.5 w-3.5 text-brand-red"
                aria-hidden="true"
              />
              <span className={lang === "en" ? "text-white" : "text-white/55"}>
                EN
              </span>
              <span className="text-white/30">|</span>
              <span className={lang === "bn" ? "text-white" : "text-white/55"}>
                বাং
              </span>
            </button>

            <span className="h-5 w-px bg-white/15" aria-hidden="true" />

            {!isAuthenticated ? (
              <>
                <Link
                  href={AUTH_ROUTES.login}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-brand-navy-hover/60 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-white/45 hover:bg-brand-navy-hover"
                >
                  <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{authLabels.login}</span>
                </Link>

                <Link
                  href={AUTH_ROUTES.register}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-hover"
                >
                  <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{authLabels.register}</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href={dashboardHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-brand-navy-hover/70 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-white/45 hover:bg-brand-navy-hover"
                >
                  <LayoutDashboard
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{authLabels.dashboard}</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-hover disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loggingOut ? (
                    <Loader2
                      className="h-4 w-4 shrink-0 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {loggingOut ? authLabels.signingOut : authLabels.logout}
                  </span>
                </button>
              </>
            )}
          </div>

          {/* Mobile (< sm: hamburger only) & Tablet (sm to < lg: lang + primary CTA + hamburger) */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t(
                "Switch language to Bangla",
                "ভাষা ইংরেজিতে পরিবর্তন করুন"
              )}
              className="hidden h-10 items-center gap-1 rounded-lg border border-white/15 bg-brand-navy-hover/60 px-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-navy-hover sm:inline-flex"
            >
              <Languages
                className="h-3.5 w-3.5 text-brand-red"
                aria-hidden="true"
              />
              <span>{lang === "en" ? "বাং" : "EN"}</span>
            </button>

            {!isAuthenticated ? (
              <Link
                href={AUTH_ROUTES.register}
                onClick={closeMenu}
                className="hidden items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-hover sm:inline-flex"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{authLabels.register}</span>
              </Link>
            ) : (
              <Link
                href={dashboardHref}
                onClick={closeMenu}
                className="hidden items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-hover sm:inline-flex"
              >
                <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{authLabels.dashboard}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={t("Toggle navigation menu", "মেনু খুলুন বা বন্ধ করুন")}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-brand-navy-hover/60 text-white transition-colors hover:bg-brand-navy-hover"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer (< lg) */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-brand-navy sm:max-h-[calc(100dvh-4.5rem)] lg:hidden">
          <div className="site-container py-4">
            <nav
              aria-label={t("Mobile Navigation", "মোবাইল নেভিগেশন")}
              className="flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-brand-navy-hover hover:text-white"
                >
                  {t(item.labelEn, item.labelBn)}
                </Link>
              ))}
            </nav>

            {/* Mobile Language Switcher */}
            <div className="mt-3 flex items-center justify-between rounded-lg border border-white/10 bg-brand-navy-hover/40 px-3 py-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-white/80">
                <Languages
                  className="h-4 w-4 text-brand-red"
                  aria-hidden="true"
                />
                <span>{t("Language", "ভাষা")}</span>
              </span>
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-brand-navy px-2.5 py-1 text-xs font-semibold text-white"
              >
                <span className={lang === "en" ? "text-white" : "text-white/50"}>
                  EN
                </span>
                <span className="text-white/30">|</span>
                <span className={lang === "bn" ? "text-white" : "text-white/50"}>
                  বাং
                </span>
              </button>
            </div>

            {/* Synchronized Mobile Auth Controls */}
            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              {!isAuthenticated ? (
                <>
                  <Link
                    href={AUTH_ROUTES.login}
                    onClick={closeMenu}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-brand-navy-hover/60 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover"
                  >
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    <span>{authLabels.login}</span>
                  </Link>

                  <Link
                    href={AUTH_ROUTES.register}
                    onClick={closeMenu}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
                  >
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{authLabels.register}</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href={dashboardHref}
                    onClick={closeMenu}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-brand-navy-hover/70 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover"
                  >
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    <span>{authLabels.dashboard}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover disabled:opacity-60"
                  >
                    {loggingOut ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>
                      {loggingOut ? authLabels.signingOut : authLabels.logout}
                    </span>
                  </button>
                </>
              )}

              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-white/75 transition-colors hover:bg-brand-navy-hover hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                <span>
                  {t("WhatsApp Support:", "হোয়াটসঅ্যাপ সহায়তা:")}{" "}
                  {siteConfig.contact.whatsappDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}