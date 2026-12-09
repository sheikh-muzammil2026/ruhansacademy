"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { loginAccount } from "@/lib/authApi";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm({ redirectTo = AUTH_ROUTES.dashboard }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const errors = {};
    if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!password) {
      errors.password = "Please enter your password.";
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
      await loginAccount({
        email: email.trim(),
        password,
      });

      const safeTarget =
        typeof redirectTo === "string" && redirectTo.startsWith("/")
          ? redirectTo
          : AUTH_ROUTES.dashboard;

      router.push(safeTarget);
      router.refresh();
    } catch (err) {
      setServerError(
        err?.message || "Unable to sign in. Please check your credentials."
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
            Sign In to {siteConfig.academyName}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-white/75">
            Access your portal using your registered email and password.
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
              Email Address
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
            <label
              htmlFor="login-password"
              className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
            >
              Password
            </label>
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
                placeholder="Enter your password"
                className={`w-full rounded-lg border bg-bg-light py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted/60 focus:outline-none ${
                  fieldErrors.password
                    ? "border-brand-red"
                    : "border-border-mist focus:border-brand-navy"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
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
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>Login</span>
              </>
            )}
          </button>

          <p className="pt-2 text-center text-sm text-text-muted">
            New to {siteConfig.academyName}?{" "}
            <Link
              href={AUTH_ROUTES.register}
              className="font-semibold text-brand-navy transition-colors hover:text-brand-red"
            >
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
