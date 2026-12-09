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
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { AUTH_ROUTES } from "@/lib/authConstants";
import BrandLogo from "@/components/common/BrandLogo";
import { logoutAccount } from "@/lib/authApi";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
];

const AUTH_LABELS = {
  login: "Login",
  register: "Register",
  dashboard: "Dashboard",
  logout: "Logout",
};

export default function Navbar({ user = null }) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isAuthenticated = Boolean(user);
  const dashboardHref =
    user?.role === "admin" ? AUTH_ROUTES.adminDashboard : AUTH_ROUTES.dashboard;
  const closeMenu = () => setMobileOpen(false);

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
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <BrandLogo href="/#home" variant="dark" onClick={closeMenu} />

          {/* Desktop Anchor Navigation (lg+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-brand-navy-hover hover:text-white"
              >
                {item.label}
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

            <span className="h-5 w-px bg-white/15" aria-hidden="true" />

            {!isAuthenticated ? (
              <>
                <Link
                  href={AUTH_ROUTES.login}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-brand-navy-hover/60 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-white/45 hover:bg-brand-navy-hover"
                >
                  <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{AUTH_LABELS.login}</span>
                </Link>

                <Link
                  href={AUTH_ROUTES.register}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-red-hover"
                >
                  <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{AUTH_LABELS.register}</span>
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
                  <span>{AUTH_LABELS.dashboard}</span>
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
                    {loggingOut ? "Signing out..." : AUTH_LABELS.logout}
                  </span>
                </button>
              </>
            )}
          </div>

          {/* Mobile & Tablet Controls (< lg) */}
          <div className="flex items-center gap-2 lg:hidden">
            {!isAuthenticated ? (
              <Link
                href={AUTH_ROUTES.register}
                onClick={closeMenu}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-hover"
              >
                <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{AUTH_LABELS.register}</span>
              </Link>
            ) : (
              <Link
                href={dashboardHref}
                onClick={closeMenu}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-red-hover"
              >
                <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{AUTH_LABELS.dashboard}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-brand-navy-hover/60 text-white transition-colors hover:bg-brand-navy-hover"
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
        <div className="border-t border-white/10 bg-brand-navy lg:hidden">
          <div className="site-container py-4">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-brand-navy-hover hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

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
                    <span>{AUTH_LABELS.login}</span>
                  </Link>

                  <Link
                    href={AUTH_ROUTES.register}
                    onClick={closeMenu}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
                  >
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{AUTH_LABELS.register}</span>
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
                    <span>{AUTH_LABELS.dashboard}</span>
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
                      {loggingOut ? "Signing out..." : AUTH_LABELS.logout}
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
                <span>WhatsApp Support: {siteConfig.contact.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
