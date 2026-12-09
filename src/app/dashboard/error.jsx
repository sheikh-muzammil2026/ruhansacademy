"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function DashboardError({ error, reset }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-soft px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border-mist bg-bg-light p-7 text-center shadow-sm">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-red/10 text-brand-red">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-lg font-bold text-text-primary">
          Something went wrong
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
          {error?.message ||
            "We could not load your account portal right now. Please try again."}
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset?.()}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-mist bg-bg-soft px-4 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-navy"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
