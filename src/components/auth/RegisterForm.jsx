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
import BrandLogo from "@/components/common/BrandLogo";
import { registerAccount } from "@/lib/authApi";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterForm() {
  const router = useRouter();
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

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const errors = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    const cleanPhone = form.phone.trim().replace(/[\s\-().]/g, "");
    if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
      errors.phone = "Enter a valid phone number (8 to 15 digits).";
    }
    if (form.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }
    if (form.confirmPassword !== form.password) {
      errors.confirmPassword = "Passwords do not match.";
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
      await registerAccount({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
      });

      setSuccessMessage("Account created. Redirecting to your dashboard...");
      router.push(siteConfig.authRoutes.dashboard);
      router.refresh();
    } catch (err) {
      setServerError(
        err?.message || "Could not create account. Please try again."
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
            Create Your Student Account
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-white/75">
            Register to access {siteConfig.academyName} courses and updates.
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
              Full Name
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
                placeholder="e.g. Tanvir Ahmed"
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
              Email Address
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
              Phone Number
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
              Password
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
                placeholder="At least 6 characters"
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

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="register-confirm-password"
              className="block text-xs font-semibold uppercase tracking-wide text-text-muted"
            >
              Confirm Password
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
                placeholder="Re-enter your password"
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
                    ? "Hide confirm password"
                    : "Show confirm password"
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
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.authLabels.register}</span>
              </>
            )}
          </button>

          <p className="pt-2 text-center text-sm text-text-muted">
            Already have an account?{" "}
            <Link
              href={siteConfig.authRoutes.login}
              className="font-semibold text-brand-navy transition-colors hover:text-brand-red"
            >
              Sign in here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
