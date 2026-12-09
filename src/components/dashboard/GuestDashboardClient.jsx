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
  MessageCircle,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { AUTH_ROUTES } from "@/lib/authConstants";
import { logoutAccount } from "@/lib/authApi";
import { useLanguage } from "@/context/LanguageContext";

export default function GuestDashboardClient({ user }) {
  const router = useRouter();
  const { t } = useLanguage();
  const [signingOut, setSigningOut] = useState(false);

  const defaultRoleLabel = t("Guest", "অতিথি");
  const displayName = user?.fullName || user?.name || defaultRoleLabel;
  const normalizedRole = String(user?.role || "guest").trim().toLowerCase();
  const roleLabel =
    normalizedRole === "guest"
      ? defaultRoleLabel
      : normalizedRole.charAt(0).toUpperCase() + normalizedRole.slice(1);

  const normalizedStatus = String(user?.status || "active").trim().toLowerCase();
  const statusLabel =
    normalizedStatus === "active"
      ? t("Active", "সক্রিয়")
      : normalizedStatus.charAt(0).toUpperCase() + normalizedStatus.slice(1);

  const statusHighlights = [
    {
      key: "status",
      label: t("Account Status", "অ্যাকাউন্টের অবস্থা"),
      value: statusLabel,
    },
    {
      key: "role",
      label: t("Assigned Role", "নির্ধারিত ভূমিকা"),
      value: roleLabel,
    },
    {
      key: "portals",
      label: t("Role Portals", "পোর্টাল মডিউল"),
      value: t("Activating Soon", "শীঘ্রই চালু হচ্ছে"),
    },
  ];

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
                <span>{t("Guest Access Active", "অতিথি অ্যাক্সেস সক্রিয়")}</span>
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
                  {signingOut
                    ? t("Signing out...", "লগআউট হচ্ছে...")
                    : t("Logout", "লগআউট")}
                </span>
              </button>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {t("Welcome to Your Account Portal", "আপনার অ্যাকাউন্ট পোর্টালে স্বাগতম")},{" "}
              {displayName}
            </h1>
            <p className="mt-1.5 text-sm text-white/80">
              {t(
                "Your account is currently registered with Guest access.",
                "আপনার অ্যাকাউন্টটি বর্তমানে অতিথি অ্যাক্সেসসহ নিবন্ধিত আছে।"
              )}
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
                    {t(
                      "Student, Teacher & Parent Portals Activating Soon",
                      "শিক্ষার্থী, শিক্ষক ও অভিভাবক পোর্টাল শীঘ্রই চালু হচ্ছে"
                    )}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {t(
                      "Dedicated Student, Teacher, and Parent dashboards are being activated soon. Once your role is enabled by the academy administration, your full portal modules, schedules, and personalized resources will appear here automatically.",
                      "শিক্ষার্থী, শিক্ষক ও অভিভাবকদের জন্য আলাদা ড্যাশবোর্ড শীঘ্রই চালু হচ্ছে। একাডেমি প্রশাসন আপনার ভূমিকা সক্রিয় করার পর আপনার ক্লাসের সময়সূচী ও রিসোর্স এখানে স্বয়ংক্রিয়ভাবে দেখা যাবে।"
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Status Highlights */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {statusHighlights.map((item) => (
                <div
                  key={item.key}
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
                    <span>{item.value}</span>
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
                    {t("Account Name", "নাম")}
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
                    {t("Email", "ইমেইল")}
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
                    {t("Phone", "মোবাইল নম্বর")}
                  </dt>
                  <dd className="mt-0.5 truncate font-semibold text-text-primary">
                    {user?.phone || t("Not provided", "দেওয়া হয়নি")}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Support Note & Action Buttons */}
            <div className="border-t border-border-mist pt-5">
              <p className="text-xs leading-relaxed text-text-muted">
                {t(
                  "Need batch enrollment assistance or role activation? Reach out directly to our admissions desk.",
                  "ব্যাচে ভর্তি বা ভূমিকা সক্রিয়করণে সহায়তা প্রয়োজন? আমাদের ভর্তি ডেস্কে সরাসরি যোগাযোগ করুন।"
                )}
              </p>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/#courses"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t("Browse Free Video Classes", "ফ্রি ভিডিও ক্লাস দেখুন")}
                  </span>
                </Link>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {t(
                      "Contact Admissions on WhatsApp",
                      "হোয়াটসঅ্যাপে ভর্তি ডেস্কে যোগাযোগ করুন"
                    )}{" "}
                    ({siteConfig.contact.whatsappDisplay})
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
