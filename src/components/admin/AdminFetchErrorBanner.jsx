"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function AdminFetchErrorBanner({ message }) {
  const router = useRouter();
  const [retrying, setRetrying] = useState(false);

  if (!message) return null;

  function handleRetry() {
    setRetrying(true);
    router.refresh();
    setTimeout(() => setRetrying(false), 800);
  }

  return (
    <div
      role="alert"
      className="flex flex-col justify-between gap-3 rounded-xl border border-brand-red/30 bg-brand-red/5 p-4 text-sm text-brand-red sm:flex-row sm:items-center no-print"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">Unable to load latest data from server</p>
          <p className="mt-0.5 text-xs text-brand-red/85">{message}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleRetry}
        disabled={retrying}
        className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-brand-red/30 bg-bg-light px-3 py-1.5 text-xs font-semibold text-brand-red transition-colors hover:bg-brand-red hover:text-white disabled:opacity-60 sm:self-auto"
      >
        <RefreshCw
          className={`h-3.5 w-3.5 ${retrying ? "animate-spin" : ""}`}
          aria-hidden="true"
        />
        <span>{retrying ? "Retrying..." : "Retry"}</span>
      </button>
    </div>
  );
}
