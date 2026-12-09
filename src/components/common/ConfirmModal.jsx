"use client";

import { useEffect } from "react";
import { AlertTriangle, Loader2, X } from "lucide-react";

export default function ConfirmModal({
  open = false,
  title = "Confirm Action",
  description = "Are you sure you want to continue? This action cannot be undone.",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  variant = "danger", // "danger" | "primary"
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !loading) {
        onCancel?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, loading, onCancel]);

  if (!open) return null;

  const isDanger = variant === "danger";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-navy/70 p-4 backdrop-blur-xs no-print"
      onClick={() => {
        if (!loading) onCancel?.();
      }}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-border-mist bg-bg-light shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border-mist px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                isDanger
                  ? "bg-brand-red/10 text-brand-red"
                  : "bg-brand-navy/10 text-brand-navy"
              }`}
            >
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2
              id="confirm-modal-title"
              className="text-base font-bold text-text-primary"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => onCancel?.()}
            aria-label="Close confirmation dialog"
            className="rounded-lg p-1 text-text-muted transition-colors hover:bg-bg-soft hover:text-text-primary disabled:opacity-40"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 py-4">
          <p className="text-sm leading-relaxed text-text-muted">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-border-mist bg-bg-soft px-5 py-3.5">
          <button
            type="button"
            disabled={loading}
            onClick={() => onCancel?.()}
            className="rounded-lg border border-border-mist bg-bg-light px-4 py-2 text-xs font-semibold text-text-primary transition-colors hover:border-brand-navy hover:text-brand-navy disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => onConfirm?.()}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-60 ${
              isDanger
                ? "bg-brand-red hover:bg-brand-red-hover"
                : "bg-brand-navy hover:bg-brand-navy-hover"
            }`}
          >
            {loading && (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            )}
            <span>{confirmLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
