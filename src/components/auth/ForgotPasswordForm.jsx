"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mail,
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { AUTH_ROUTES } from "@/lib/authConstants";
import BrandLogo from "@/components/common/BrandLogo";
import { requestPasswordReset, resetPasswordWithOtp } from "@/lib/authApi";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_REGEX = /^\d{6}$/;

export default function ForgotPasswordForm() {
  const router = useRouter();
  const { t } = useLanguage();

  const [step, setStep] = useState(1); // 1 = request OTP, 2 = verify & reset, 3 = success
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleRequestOtp(event) {
    event.preventDefault();
    setServerError("");
    setInfoMessage("");

    const trimmedEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFieldErrors({
        email: t(
          "Please enter a valid email address.",
          "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।"
        ),
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      await requestPasswordReset({ email: trimmedEmail });
      setEmail(trimmedEmail);
      setInfoMessage(
        t(
          "If an account exists for this email, a 6-digit verification code has been sent.",
          "এই ইমেইলে অ্যাকাউন্ট থাকলে একটি ৬-সংখ্যার যাচাইকরণ কোড পাঠানো হয়েছে।"
        )
      );
      setStep(2);
    } catch (err) {
      setServerError(
        err?.message ||
          t(
            "Unable to send reset code. Please try again.",
            "রিসেট কোড পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
          )
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResendOtp() {
    setServerError("");
    setInfoMessage("");
    setResending(true);
    try {
      await requestPasswordReset({ email: email.trim().toLowerCase() });
      setInfoMessage(
        t(
          "A new 6-digit verification code has been sent to your email.",
          "আপনার ইমেইলে নতুন ৬-সংখ্যার যাচাইকরণ কোড পাঠানো হয়েছে।"
        )
      );
    } catch (err) {
      setServerError(
        err?.message ||
          t(
            "Unable to resend code right now. Please try again.",
            "এই মুহূর্তে কোড পুনরায় পাঠানো যায়নি। আবার চেষ্টা করুন।"
          )
      );
    } finally {
      setResending(false);
    }
  }

  async function handleResetSubmit(event) {
    event.preventDefault();
    setServerError("");
    setInfoMessage("");

    const errors = {};
    const trimmedOtp = otp.trim();
    if (!OTP_REGEX.test(trimmedOtp)) {
      errors.otp = t(
        "Enter the 6-digit code sent to your email.",
        "আপনার ইমেইলে পাঠানো ৬-সংখ্যার কোডটি লিখুন।"
      );
    }
    if (newPassword.length < 6) {
      errors.newPassword = t(
        "New password must be at least 6 characters.",
        "নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"
      );
    }
    if (confirmPassword !== newPassword) {
      errors.confirmPassword = t(
        "Passwords do not match.",
        "পাসওয়ার্ড দুটি মিলছে না।"
      );
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      await resetPasswordWithOtp({
        email: email.trim().toLowerCase(),
        otp: trimmedOtp,
        newPassword,
      });
      setStep(3);
    } catch (err) {
      setServerError(
        err?.message ||
          t(
            "Unable to reset password. Please check the code and try again.",
            "পাসওয়ার্ড পরিবর্তন করা যায়নি। কোডটি যাচাই করে আবার চেষ্টা করুন।"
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
            {step === 1 && t("Reset Your Password", "পাসওয়ার্ড রিসেট করুন")}
            {step === 2 &&
              t("Verify Code & Set Password", "কোড যাচাই ও নতুন পাসওয়ার্ড")}
            {step === 3 &&
              t("Password Updated", "পাসওয়ার্ড সফলভাবে আপডেট হয়েছে")}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-white/75">
            {step === 1 &&
              t(
                "Enter your registered email address and we will send you a 6-digit verification code.",
                "আপনার নিবন্ধিত ইমেইল ঠিকানা লিখুন, আমরা ৬-সংখ্যার যাচাইকরণ কোড পাঠাব।"
              )}
            {step === 2 &&
              t(
                "Enter the 6-digit code from your email along with your new password.",
                "আপনার ইমেইলে আসা ৬-সংখ্যার কোড এবং নতুন পাসওয়ার্ড লিখুন।"
              )}
            {step === 3 &&
              t(
                "Your password has been changed securely. You can sign in now.",
                "আপনার পাসওয়ার্ড নিরাপদে পরিবর্তন হয়েছে। এখন লগইন করতে পারবেন।"
              )}
          </p>

          {/* Compact 3-Step Indicator */}
          <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold">
            {[
              { id: 1, label: t("1. Email", "১. ইমেইল") },
              { id: 2, label: t("2. Verify & Reset", "২. যাচাই ও রিসেট") },
              { id: 3, label: t("3. Done", "৩. সম্পন্ন") },
            ].map((item) => (
              <span
                key={item.id}
                className={`rounded-full px-2.5 py-0.5 ${
                  step === item.id
                    ? "bg-brand-red text-white"
                    : step > item.id
                      ? "bg-white/20 text-white"
                      : "bg-white/10 text-white/60"
                }`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6">
          {serverError && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-lg border border-brand-red/30 bg-brand-red/5 p-3.5 text-sm text-brand-red"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{serverError}</span>
            </div>
          )}

          {infoMessage && step === 2 && (
            <div
              role="status"
              className="mb-4 flex items-start gap-2.5 rounded-lg border border-brand-navy/20 bg-bg-soft p-3.5 text-xs leading-relaxed text-brand-navy"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-navy"
                aria-hidden="true"
              />
              <span>{infoMessage}</span>
            </div>
          )}

          {/* STEP 1: Request OTP */}
          {step === 1 && (
            <form onSubmit={handleRequestOtp} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="forgot-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
                >
                  {t("Registered Email Address", "নিবন্ধিত ইমেইল ঠিকানা")}
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: "" }));
                      }
                    }}
                    placeholder="you@example.com"
                    className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                      fieldErrors.email
                        ? "border-brand-red"
                        : "border-border-mist focus:border-brand-navy"
                    }`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-brand-red">
                    {fieldErrors.email}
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
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>{t("Sending Code...", "কোড পাঠানো হচ্ছে...")}</span>
                  </>
                ) : (
                  <>
                    <span>
                      {t("Send Verification Code", "যাচাইকরণ কোড পাঠান")}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <div className="pt-2 text-center">
                <Link
                  href={AUTH_ROUTES.login}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy transition-colors hover:text-brand-red"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{t("Back to Login", "লগইনে ফিরে যান")}</span>
                </Link>
              </div>
            </form>
          )}

          {/* STEP 2: Verify OTP & Set New Password */}
          {step === 2 && (
            <form onSubmit={handleResetSubmit} noValidate className="space-y-4">
              <div className="flex items-center justify-between gap-2 rounded-lg border border-border-mist bg-bg-soft px-3.5 py-2.5 text-xs">
                <span className="truncate font-medium text-text-primary">
                  {email}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setOtp("");
                    setServerError("");
                    setInfoMessage("");
                    setFieldErrors({});
                  }}
                  className="shrink-0 font-semibold text-brand-navy hover:text-brand-red"
                >
                  {t("Change", "পরিবর্তন")}
                </button>
              </div>

              {/* 6-digit OTP */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="reset-otp"
                    className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
                  >
                    {t("6-Digit Verification Code", "৬-সংখ্যার যাচাইকরণ কোড")}
                  </label>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resending}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy transition-colors hover:text-brand-red disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`h-3 w-3 ${resending ? "animate-spin" : ""}`}
                      aria-hidden="true"
                    />
                    <span>
                      {resending
                        ? t("Sending...", "পাঠানো হচ্ছে...")
                        : t("Resend Code", "পুনরায় পাঠান")}
                    </span>
                  </button>
                </div>
                <div className="relative mt-1.5">
                  <KeyRound
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="reset-otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 6);
                      setOtp(digitsOnly);
                      if (fieldErrors.otp) {
                        setFieldErrors((prev) => ({ ...prev, otp: "" }));
                      }
                    }}
                    placeholder="123456"
                    className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-3.5 text-sm tracking-[0.25em] text-text-primary placeholder:tracking-normal placeholder:text-text-muted/60 focus:outline-none ${
                      fieldErrors.otp
                        ? "border-brand-red"
                        : "border-border-mist focus:border-brand-navy"
                    }`}
                  />
                </div>
                {fieldErrors.otp && (
                  <p className="mt-1 text-xs text-brand-red">
                    {fieldErrors.otp}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div>
                <label
                  htmlFor="reset-new-password"
                  className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
                >
                  {t("New Password", "নতুন পাসওয়ার্ড")}
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="reset-new-password"
                    type={showNewPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      if (fieldErrors.newPassword) {
                        setFieldErrors((prev) => ({ ...prev, newPassword: "" }));
                      }
                    }}
                    placeholder={t("At least 6 characters", "কমপক্ষে ৬ অক্ষর")}
                    className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                      fieldErrors.newPassword
                        ? "border-brand-red"
                        : "border-border-mist focus:border-brand-navy"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    aria-label={
                      showNewPassword
                        ? t("Hide password", "পাসওয়ার্ড লুকান")
                        : t("Show password", "পাসওয়ার্ড দেখুন")
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted transition-colors hover:text-brand-navy"
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {fieldErrors.newPassword && (
                  <p className="mt-1 text-xs text-brand-red">
                    {fieldErrors.newPassword}
                  </p>
                )}
              </div>

              {/* Confirm New Password */}
              <div>
                <label
                  htmlFor="reset-confirm-password"
                  className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
                >
                  {t("Confirm New Password", "নতুন পাসওয়ার্ড নিশ্চিত করুন")}
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="reset-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (fieldErrors.confirmPassword) {
                        setFieldErrors((prev) => ({
                          ...prev,
                          confirmPassword: "",
                        }));
                      }
                    }}
                    placeholder={t(
                      "Re-enter your new password",
                      "নতুন পাসওয়ার্ডটি আবার লিখুন"
                    )}
                    className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                      fieldErrors.confirmPassword
                        ? "border-brand-red"
                        : "border-border-mist focus:border-brand-navy"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? t("Hide confirm password", "পাসওয়ার্ড লুকান")
                        : t("Show confirm password", "পাসওয়ার্ড দেখুন")
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted transition-colors hover:text-brand-navy"
                  >
                    {showConfirmPassword ? (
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
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>
                      {t("Updating Password...", "পাসওয়ার্ড আপডেট হচ্ছে...")}
                    </span>
                  </>
                ) : (
                  <span>{t("Reset Password", "পাসওয়ার্ড পরিবর্তন করুন")}</span>
                )}
              </button>
            </form>
          )}

          {/* STEP 3: Completion */}
          {step === 3 && (
            <div className="space-y-5 py-2 text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-navy/10 text-brand-navy">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-text-primary">
                  {t(
                    "Your password has been reset!",
                    "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তিত হয়েছে!"
                  )}
                </h2>
                <p className="mt-1.5 text-sm text-text-muted">
                  {t(
                    "Use your new password to sign in to your account.",
                    "আপনার নতুন পাসওয়ার্ড ব্যবহার করে অ্যাকাউন্টে লগইন করুন।"
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => router.push(AUTH_ROUTES.login)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-red-hover"
              >
                <span>{t("Go to Login", "লগইন পেজে যান")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
