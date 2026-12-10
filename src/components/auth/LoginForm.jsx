"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  AlertCircle,
  Loader2,
} from "lucide-react";
import siteConfig from "@/config/siteConfig";
import { AUTH_ROUTES } from "@/lib/authConstants";
import BrandLogo from "@/components/common/BrandLogo";
import { getAccountProfile, loginAccount } from "@/lib/authApi";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm({ redirectTo = AUTH_ROUTES.dashboard }) {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const institutionName = t(siteConfig.academyName, siteConfig.academyNameBn);

  function validate() {
    const errors = {};
    if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = t(
        "Please enter a valid email address.",
        "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।"
      );
    }
    if (!password) {
      errors.password = t(
        "Please enter your password.",
        "অনুগ্রহ করে আপনার পাসওয়ার্ড লিখুন।"
      );
    }
    return errors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const loginPayload = await loginAccount({
        email: email.trim(),
        password,
      });

      let resolvedRole = String(loginPayload?.user?.role || "")
        .trim()
        .toLowerCase();

      if (!resolvedRole) {
        try {
          const profileRes = await getAccountProfile();
          resolvedRole = String(profileRes?.data?.role || "")
            .trim()
            .toLowerCase();
        } catch {
          // Fall back to default dashboard route when profile lookup is unavailable
        }
      }

      const isSafeCustomRedirect =
        typeof redirectTo === "string" &&
        redirectTo.startsWith("/") &&
        !redirectTo.startsWith("//");

      let safeTarget = isSafeCustomRedirect
        ? redirectTo
        : AUTH_ROUTES.dashboard;

      if (
        resolvedRole === "admin" &&
        (safeTarget === AUTH_ROUTES.dashboard || safeTarget === "/")
      ) {
        safeTarget = AUTH_ROUTES.adminDashboard;
      }

      // Full document navigation guarantees the newly set HttpOnly session cookie
      // is sent cleanly to proxy.js and Server Components without hitting router prefetch cache.
      window.location.assign(safeTarget);
    } catch (err) {
      const rawMessage = String(err?.message || "").toLowerCase();
      let friendlyMessage = err?.message;

      if (err?.status === 403 || rawMessage.includes("suspended") || rawMessage.includes("inactive")) {
        friendlyMessage = t(
          "Your account is inactive or suspended. Please contact support.",
          "আপনার অ্যাকাউন্টটি নিষ্ক্রিয় বা স্থগিত করা হয়েছে। সহায়তার জন্য যোগাযোগ করুন।"
        );
      } else if (
        err?.status === 401 ||
        rawMessage.includes("invalid email or password") ||
        rawMessage.includes("invalid credentials")
      ) {
        friendlyMessage = t(
          "Invalid email or password. Please check your credentials and try again.",
          "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়। যাচাই করে আবার চেষ্টা করুন।"
        );
      } else if (err?.code === "NETWORK_ERROR") {
        friendlyMessage = t(
          "Unable to reach the server. Please check your connection and try again.",
          "সার্ভারের সাথে সংযোগ করা যাচ্ছে না। ইন্টারনেট সংযোগ যাচাই করে আবার চেষ্টা করুন।"
        );
      }

      setServerError(
        friendlyMessage ||
          t(
            "Unable to sign in. Please check your credentials.",
            "লগইন করা যায়নি। আপনার ইমেইল ও পাসওয়ার্ড যাচাই করুন।"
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
            {t(
              `Sign In to ${siteConfig.academyName}`,
              `${institutionName}-এ লগইন করুন`
            )}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-white/75">
            {t(
              "Access your portal using your registered email and password.",
              "আপনার নিবন্ধিত ইমেইল ও পাসওয়ার্ড দিয়ে পোর্টালে প্রবেশ করুন।"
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

          {/* Email Address */}
          <div>
            <label
              htmlFor="login-email"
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
                id="login-email"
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

          {/* Password */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
              >
                {t("Password", "পাসওয়ার্ড")}
              </label>
              <Link
                href={AUTH_ROUTES.forgotPassword}
                className="text-xs font-semibold text-brand-navy transition-colors hover:text-brand-red"
              >
                {t("Forgot Password?", "পাসওয়ার্ড ভুলে গেছেন?")}
              </Link>
            </div>
            <div className="relative mt-1.5">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: "" }));
                  }
                }}
                placeholder={t(
                  "Enter your password",
                  "আপনার পাসওয়ার্ড লিখুন"
                )}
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

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-red-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t("Signing In...", "লগইন হচ্ছে...")}</span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>{t("Login", "লগইন")}</span>
              </>
            )}
          </button>

          <p className="pt-2 text-center text-sm text-text-muted">
            {t(
              `New to ${siteConfig.academyName}?`,
              `${institutionName}-এ নতুন?`
            )}{" "}
            <Link
              href={AUTH_ROUTES.register}
              className="font-semibold text-brand-navy transition-colors hover:text-brand-red"
            >
              {t("Create an account", "নতুন অ্যাকাউন্ট তৈরি করুন")}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
