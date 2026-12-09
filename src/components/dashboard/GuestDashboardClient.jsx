"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Clock,
  BookOpen,
  Mail,
  Phone,
  User,
  LogOut,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import siteConfig from "@/config/siteConfig";
import { AUTH_ROUTES } from "@/lib/authConstants";
import { logoutAccount } from "@/lib/authApi";

const GUEST_PORTAL_COPY = {
  badgeLabel: "Guest Access Active",
  roleLabel: "Guest",
  heading: "Welcome to Your Account Portal",
  subheading: "Your account is currently registered with Guest access.",
  noticeTitle: "Student, Teacher & Parent Portals Activating Soon",
  noticeBody:
    "Dedicated Student, Teacher, and Parent dashboards are being activated soon. Once your role is enabled by the academy administration, your full portal modules, schedules, and personalized resources will appear here automatically.",
  secondaryNote:
    "Need batch enrollment assistance or role activation? Reach out directly to our admissions desk.",
  primaryCtaLabel: "Browse Free Video Classes",
  primaryCtaHref: "/#courses",
  supportCtaLabel: "Contact Admissions on WhatsApp",
  logoutLabel: "Logout",
  statusHighlights: [
    {
      label: "Account Status",
      value: "Verified & Active",
    },
    {
      label: "Assigned Role",
      value: "Guest",
    },
    {
      label: "Role Portals",
      value: "Activating Soon",
    },
  ],
};

export default function GuestDashboardClient({ user }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const displayName =
    user?.fullName || user?.name || GUEST_PORTAL_COPY.roleLabel;
  const roleLabel =
    user?.role && user.role !== "guest"
      ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
      : GUEST_PORTAL_COPY.roleLabel;

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await logoutAccount();
    } catch {
      // Proceed cleanly even if session already expired
    } finally {
      router.push(AUTH_ROUTES.login);
      router.refresh();
    }
  }

  return (
    <section className="site-container py-10 sm:py-14">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Main Branded Account Status / Portal Notice Card */}
        <div className="overflow-hidden rounded-2xl border border-border-mist bg-bg-light shadow-sm">
          {/* Brand Navy Top Banner */}
          <div className="bg-brand-navy px-6 py-7 text-white sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-brand-navy-hover/80 px-3.5 py-1 text-xs font-semibold text-white">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-brand-red"
                  aria-hidden="true"
                />
                <span>{GUEST_PORTAL_COPY.badgeLabel}</span>
              </span>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-brand-navy-hover/70 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-brand-red hover:bg-brand-red disabled:opacity-60"
              >
                {signingOut ? (
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {signingOut ? "Signing out..." : GUEST_PORTAL_COPY.logoutLabel}
                </span>
              </button>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {GUEST_PORTAL_COPY.heading}, {displayName}
            </h1>
            <p className="mt-1.5 text-sm text-white/80">
              {GUEST_PORTAL_COPY.subheading}
            </p>
          </div>

          {/* Card Body */}
          <div className="space-y-6 p-6 sm:p-8">
            {/* Portal Activation Notice */}
            <div className="rounded-xl border border-border-mist bg-bg-soft p-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-navy text-white">
                  <Clock className="h-5 w-5 text-brand-red" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-text-primary">
                    {GUEST_PORTAL_COPY.noticeTitle}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {GUEST_PORTAL_COPY.noticeBody}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Highlights */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {GUEST_PORTAL_COPY.statusHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border-mist bg-bg-light p-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
                    {item.label}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-brand-red"
                      aria-hidden="true"
                    />
                    <span>
                      {item.label === "Assigned Role" ? roleLabel : item.value}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            {/* Registered Account Summary */}
            <dl className="grid grid-cols-1 gap-4 rounded-xl border border-border-mist bg-bg-soft p-4 text-sm sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <User
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase text-text-muted">
                    Account Name
                  </dt>
                  <dd className="mt-0.5 truncate font-semibold text-text-primary">
                    {displayName}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase text-text-muted">
                    Email
                  </dt>
                  <dd className="mt-0.5 truncate font-semibold text-text-primary">
                    {user?.email || "—"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase text-text-muted">
                    Phone
                  </dt>
                  <dd className="mt-0.5 truncate font-semibold text-text-primary">
                    {user?.phone || siteConfig.contact.phoneDisplay}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Support Note & Action Buttons */}
            <div className="border-t border-border-mist pt-5">
              <p className="text-xs leading-relaxed text-text-muted">
                {GUEST_PORTAL_COPY.secondaryNote}
              </p>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={GUEST_PORTAL_COPY.primaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{GUEST_PORTAL_COPY.primaryCtaLabel}</span>
                </Link>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
                >
                  <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {GUEST_PORTAL_COPY.supportCtaLabel} (
                    {siteConfig.contact.whatsappDisplay})
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
