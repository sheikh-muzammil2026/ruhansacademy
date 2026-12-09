"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { AUTH_ROUTES } from "@/lib/authConstants";
import BrandLogo from "@/components/common/BrandLogo";
import { registerAccount } from "@/lib/authApi";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterForm() {
  const router = useRouter();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const institutionName = t(siteConfig.academyName, siteConfig.academyNameBn);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const errors = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = t(
        "Full name must be at least 2 characters.",
        "পূর্ণ নাম কমপক্ষে ২ অক্ষরের হতে হবে।"
      );
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = t(
        "Please enter a valid email address.",
        "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।"
      );
    }
    const cleanPhone = form.phone.trim().replace(/[\s\-().]/g, "");
    if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
      errors.phone = t(
        "Enter a valid phone number (8 to 15 digits).",
        "একটি সঠিক মোবাইল নম্বর লিখুন (৮ থেকে ১৫ সংখ্যা)।"
      );
    }
    if (form.password.length < 6) {
      errors.password = t(
        "Password must be at least 6 characters.",
        "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"
      );
    }
    if (form.confirmPassword !== form.password) {
      errors.confirmPassword = t(
        "Passwords do not match.",
        "পাসওয়ার্ড দুটি মিলছে না।"
      );
    }
    return errors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");
    setSuccessMessage("");

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const cleanPhone = form.phone.trim().replace(/\s+/g, "");
      await registerAccount({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: cleanPhone,
        password: form.password,
      });

      setSuccessMessage(
        t(
          "Account created. Redirecting to your dashboard...",
          "অ্যাকাউন্ট তৈরি হয়েছে। আপনার ড্যাশবোর্ডে নিয়ে যাওয়া হচ্ছে..."
        )
      );
      router.push(AUTH_ROUTES.dashboard);
      router.refresh();
    } catch (err) {
      const rawMessage = String(err?.message || "").toLowerCase();
      let friendlyMessage = err?.message;

      if (rawMessage.includes("phone")) {
        friendlyMessage = t(
          "An account with this phone number already exists.",
          "এই মোবাইল নম্বর দিয়ে ইতিমধ্যেই একটি অ্যাকাউন্ট রয়েছে।"
        );
        setFieldErrors((prev) => ({ ...prev, phone: friendlyMessage }));
      } else if (
        err?.status === 409 ||
        err?.status === 422 ||
        rawMessage.includes("already exists") ||
        rawMessage.includes("email")
      ) {
        friendlyMessage = t(
          "An account with this email address already exists. Please sign in instead.",
          "এই ইমেইল ঠিকানা দিয়ে ইতিমধ্যেই একটি অ্যাকাউন্ট রয়েছে। অনুগ্রহ করে লগইন করুন।"
        );
        setFieldErrors((prev) => ({ ...prev, email: friendlyMessage }));
      } else if (err?.code === "NETWORK_ERROR") {
        friendlyMessage = t(
          "Unable to reach the server. Please check your connection and try again.",
          "সার্ভারের সাথে সংযোগ করা যাচ্ছে না। ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন।"
        );
      }

      setServerError(
        friendlyMessage ||
          t(
            "Could not create account. Please try again.",
            "অ্যাকাউন্ট তৈরি করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
          )
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="overflow-hidden rounded-2xl border border-border-mist bg-bg-light shadow-md">
        {/* Navy Header Accent */}
        <div className="bg-brand-navy px-6 py-7 text-white">
          <BrandLogo href="/" variant="dark" />
          <h1 className="mt-5 text-xl font-bold tracking-tight">
            {t("Create Your Account", "নতুন অ্যাকাউন্ট তৈরি করুন")}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-white/75">
            {t(
              `Register for ${siteConfig.academyName} portal updates and classes.`,
              `${institutionName}-এর পোর্টাল আপডেট ও ক্লাসের জন্য নিবন্ধন করুন।`
            )}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
          {serverError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-brand-red/30 bg-brand-red/5 p-3.5 text-sm text-brand-red"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{serverError}</span>
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-lg border border-brand-navy/25 bg-bg-soft p-3.5 text-sm text-brand-navy"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label
              htmlFor="register-fullname"
              className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
            >
              {t("Full Name", "পূর্ণ নাম")}
            </label>
            <div className="relative mt-1.5">
              <User
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="register-fullname"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder={t("e.g. Tanvir Ahmed", "যেমন: তানভীর আহমেদ")}
                className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                  fieldErrors.fullName
                    ? "border-brand-red"
                    : "border-border-mist focus:border-brand-navy"
                }`}
              />
            </div>
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-brand-red">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="register-email"
              className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
            >
              {t("Email Address", "ইমেইল ঠিকানা")}
            </label>
            <div className="relative mt-1.5">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@example.com"
                className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                  fieldErrors.email
                    ? "border-brand-red"
                    : "border-border-mist focus:border-brand-navy"
                }`}
              />
            </div>
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-brand-red">{fieldErrors.email}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="register-phone"
              className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
            >
              {t("Phone Number", "মোবাইল নম্বর")}
            </label>
            <div className="relative mt-1.5">
              <Phone
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="register-phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="01XXXXXXXXX"
                className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                  fieldErrors.phone
                    ? "border-brand-red"
                    : "border-border-mist focus:border-brand-navy"
                }`}
              />
            </div>
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-brand-red">{fieldErrors.phone}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="register-password"
              className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
            >
              {t("Password", "পাসওয়ার্ড")}
            </label>
            <div className="relative mt-1.5">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => updateField("password", e.target.value)}
                placeholder={t("At least 6 characters", "কমপক্ষে ৬ অক্ষর")}
                className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                  fieldErrors.password
                    ? "border-brand-red"
                    : "border-border-mist focus:border-brand-navy"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? t("Hide password", "পাসওয়ার্ড লুকান")
                    : t("Show password", "পাসওয়ার্ড দেখুন")
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted transition-colors hover:text-brand-navy"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="mt-1 text-xs text-brand-red">
                {fieldErrors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="register-confirm-password"
              className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
            >
              {t("Confirm Password", "পাসওয়ার্ড নিশ্চিত করুন")}
            </label>
            <div className="relative mt-1.5">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="register-confirm-password"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={(e) => updateField("confirmPassword", e.target.value)}
                placeholder={t(
                  "Re-enter your password",
                  "পাসওয়ার্ডটি আবার লিখুন"
                )}
                className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                  fieldErrors.confirmPassword
                    ? "border-brand-red"
                    : "border-border-mist focus:border-brand-navy"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={
                  showConfirm
                    ? t("Hide confirm password", "পাসওয়ার্ড লুকান")
                    : t("Show confirm password", "পাসওয়ার্ড দেখুন")
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted transition-colors hover:text-brand-navy"
              >
                {showConfirm ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {fieldErrors.confirmPassword && (
              <p className="mt-1 text-xs text-brand-red">
                {fieldErrors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-red-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t("Creating Account...", "অ্যাকাউন্ট তৈরি হচ্ছে...")}</span>
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>{t("Register", "নিবন্ধন করুন")}</span>
              </>
            )}
          </button>

          <p className="pt-2 text-center text-sm text-text-muted">
            {t("Already have an account?", "ইতিমধ্যেই অ্যাকাউন্ট আছে?")}{" "}
            <Link
              href={AUTH_ROUTES.login}
              className="font-semibold text-brand-navy transition-colors hover:text-brand-red"
            >
              {t("Sign in here", "এখানে লগইন করুন")}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
