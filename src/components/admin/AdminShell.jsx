"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  SlidersHorizontal,
  Video,
  MessageSquareQuote,
  Images,
  ExternalLink,
  LogOut,
  Loader2,
  Languages,
  Menu,
  X,
} from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import siteConfig from "@/config/siteConfig";
import { AUTH_ROUTES } from "@/lib/authConstants";
import { logoutAccount } from "@/lib/authApi";
import { useLanguage } from "@/context/LanguageContext";

const ADMIN_BASE = AUTH_ROUTES.adminDashboard;
const DEFAULT_ADMIN_NAME = "Administrator";

const ADMIN_NAV_ITEMS = [
  { label: "Overview", href: ADMIN_BASE, icon: LayoutDashboard },
  {
    label: "Hero & Stats",
    href: `${ADMIN_BASE}/hero-stats`,
    icon: SlidersHorizontal,
  },
  { label: "Course Videos", href: `${ADMIN_BASE}/courses`, icon: Video },
  { label: "Reviews", href: `${ADMIN_BASE}/testimonials`, icon: MessageSquareQuote },
  { label: "Media Gallery", href: `${ADMIN_BASE}/gallery`, icon: Images },
];

export default function AdminShell({ admin, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, toggleLanguage } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await logoutAccount();
    } catch {
      // Proceed to login even if session already expired
    } finally {
      setSidebarOpen(false);
      router.push(AUTH_ROUTES.login);
      router.refresh();
    }
  }

  return (
    <div className="flex min-h-screen bg-bg-soft text-text-primary">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-brand-navy text-white lg:flex no-print">
        <div className="flex h-[72px] items-center border-b border-white/10 px-5">
          <BrandLogo href={ADMIN_BASE} variant="dark" showSubtitle={false} />
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Admin CMS Navigation">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === ADMIN_BASE
                ? pathname === ADMIN_BASE
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand-red text-white shadow-xs"
                    : "text-white/80 hover:bg-brand-navy-hover hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 rounded-lg bg-brand-navy-hover/70 px-3 py-2.5">
            <p className="truncate text-xs font-semibold text-white">
              {admin?.fullName || admin?.name || DEFAULT_ADMIN_NAME}
            </p>
            <p className="truncate text-[11px] text-white/65">
              {admin?.email || "Administrator"}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-white/90 transition-colors hover:bg-brand-navy-hover"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Live Site</span>
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-brand-red hover:bg-brand-red hover:text-white disabled:opacity-60"
            >
              {signingOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{signingOut ? "Signing out..." : "Logout"}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation Drawer"
        >
          <div
            className="fixed inset-0 bg-brand-navy/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10 flex w-64 max-w-[80vw] flex-col bg-brand-navy text-white shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <BrandLogo
                href={ADMIN_BASE}
                variant="dark"
                showSubtitle={false}
                onClick={() => setSidebarOpen(false)}
              />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="rounded-lg p-1.5 text-white/80 hover:bg-brand-navy-hover"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-4">
              {ADMIN_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === ADMIN_BASE
                    ? pathname === ADMIN_BASE
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-brand-red text-white"
                        : "text-white/80 hover:bg-brand-navy-hover hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="space-y-2.5 border-t border-white/10 p-4">
              <div className="rounded-lg bg-brand-navy-hover/70 px-3 py-2">
                <p className="truncate text-xs font-semibold text-white">
                  {admin?.fullName || admin?.name || DEFAULT_ADMIN_NAME}
                </p>
                <p className="truncate text-[11px] text-white/65">
                  {admin?.email || "Administrator"}
                </p>
              </div>
              <Link
                href="/"
                onClick={() => setSidebarOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-white/90 hover:bg-brand-navy-hover"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Live Site</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-3 py-2 text-xs font-semibold text-white disabled:opacity-60"
              >
                {signingOut ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{signingOut ? "Signing out..." : "Logout"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border-mist bg-bg-light px-4 sm:px-6 lg:h-[72px] lg:px-8 no-print">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-mist text-brand-navy lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-text-primary sm:text-base">
                {siteConfig.academyName} Admin CMS
              </p>
              <p className="hidden truncate text-xs text-text-muted sm:block">
                Manage hero intro video, stats, course playlists, reviews, and media gallery
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle site language"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-mist bg-bg-soft px-2.5 py-2 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-navy"
            >
              <Languages
                className="h-3.5 w-3.5 text-brand-red"
                aria-hidden="true"
              />
              <span>{lang === "en" ? "EN | বাং" : "বাং | EN"}</span>
            </button>
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-lg border border-border-mist bg-bg-soft px-3 py-2 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-navy sm:inline-flex"
            >
              <span>Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-hover disabled:opacity-60"
            >
              {signingOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {signingOut ? "Signing out..." : "Logout"}
              </span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
