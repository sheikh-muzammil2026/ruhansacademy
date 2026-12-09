"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "ra_lang";
const COOKIE_KEY = "ra_lang";
const DEFAULT_LANG = "en";
const SUPPORTED_LANGS = new Set(["en", "bn"]);

const listeners = new Set();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readStoredLanguage() {
  if (typeof window === "undefined") return DEFAULT_LANG;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.has(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing modes
  }

  try {
    const cookieMatch = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith(`${COOKIE_KEY}=`));
    const cookieValue = cookieMatch ? cookieMatch.split("=")[1] : "";
    if (cookieValue && SUPPORTED_LANGS.has(cookieValue)) {
      return cookieValue;
    }
  } catch {
    // Ignore cookie read errors
  }

  return DEFAULT_LANG;
}

function persistLanguage(nextLang) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, nextLang);
  } catch {
    // Ignore storage write errors
  }

  try {
    document.cookie = `${COOKIE_KEY}=${nextLang}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie write errors
  }

  notifyListeners();
}

function subscribeLanguage(callback) {
  listeners.add(callback);

  const handleStorage = (event) => {
    if (!event.key || event.key === STORAGE_KEY) {
      callback();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }

  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getServerSnapshot() {
  return DEFAULT_LANG;
}

const LanguageContext = createContext({
  lang: DEFAULT_LANG,
  isBangla: false,
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (enText) => enText,
});

export function LanguageProvider({ children }) {
  const lang = useSyncExternalStore(
    subscribeLanguage,
    readStoredLanguage,
    getServerSnapshot
  );

  useEffect(() => {
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLanguage = useCallback((nextLang) => {
    const normalized = SUPPORTED_LANGS.has(nextLang) ? nextLang : DEFAULT_LANG;
    persistLanguage(normalized);
  }, []);

  const toggleLanguage = useCallback(() => {
    const current = readStoredLanguage();
    const next = current === "en" ? "bn" : "en";
    persistLanguage(next);
  }, []);

  const t = useCallback(
    (enText, bnText) => {
      if (
        lang === "bn" &&
        bnText !== undefined &&
        bnText !== null &&
        bnText !== ""
      ) {
        return bnText;
      }
      return enText;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      lang,
      isBangla: lang === "bn",
      setLanguage,
      toggleLanguage,
      t,
    }),
    [lang, setLanguage, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export default LanguageContext;
