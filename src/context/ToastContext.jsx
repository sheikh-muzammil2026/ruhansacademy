"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

const ToastContext = createContext({
  showToast: () => {},
  success: () => {},
  error: () => {},
  info: () => {},
  dismissToast: () => {},
});

const DEFAULT_DURATION_MS = 4500;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    ({ type = "info", message, duration = DEFAULT_DURATION_MS }) => {
      if (!message) return;
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      setToasts((prev) => [...prev.slice(-3), { id, type, message }]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismissToast(id);
        }, duration);
        timersRef.current.set(id, timer);
      }
    },
    [dismissToast]
  );

  const success = useCallback(
    (message, duration) => showToast({ type: "success", message, duration }),
    [showToast]
  );

  const error = useCallback(
    (message, duration) => showToast({ type: "error", message, duration }),
    [showToast]
  );

  const info = useCallback(
    (message, duration) => showToast({ type: "info", message, duration }),
    [showToast]
  );

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      for (const timer of activeTimers.values()) {
        clearTimeout(timer);
      }
      activeTimers.clear();
    };
  }, []);

  const value = useMemo(
    () => ({ showToast, success, error, info, dismissToast }),
    [showToast, success, error, info, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      {toasts.length > 0 && (
        <div
          aria-live="polite"
          aria-atomic="false"
          className="pointer-events-none fixed bottom-4 right-4 z-[70] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6 no-print"
        >
          {toasts.map((toast) => {
            const isSuccess = toast.type === "success";
            const isError = toast.type === "error";
            const Icon = isSuccess
              ? CheckCircle2
              : isError
                ? AlertCircle
                : Info;

            return (
              <div
                key={toast.id}
                role={isError ? "alert" : "status"}
                className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-bg-light p-3.5 text-sm shadow-lg ${
                  isError
                    ? "border-brand-red/35 text-brand-red"
                    : isSuccess
                      ? "border-brand-navy/25 text-brand-navy"
                      : "border-border-mist text-text-primary"
                }`}
              >
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isError
                      ? "text-brand-red"
                      : isSuccess
                        ? "text-brand-navy"
                        : "text-text-muted"
                  }`}
                  aria-hidden="true"
                />
                <p className="min-w-0 flex-1 leading-snug font-medium">
                  {toast.message}
                </p>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="shrink-0 rounded-md p-0.5 text-text-muted transition-colors hover:bg-bg-soft hover:text-text-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}

export default ToastContext;
