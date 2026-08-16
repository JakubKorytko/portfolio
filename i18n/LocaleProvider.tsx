"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { messages, type Locale, type Messages } from "./messages";

const STORAGE_KEY = "portfolio-locale";
const LOCALE_LEAVE_MS = 120;
const LOCALE_ENTER_MS = 180;

export type LocalePhase = "idle" | "leaving" | "entering";

type LocaleContextValue = {
  locale: Locale;
  localePhase: LocalePhase;
  isLocaleTransitioning: boolean;
  setLocale: (locale: Locale) => void;
  t: Messages;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "pl" || stored === "en" ? stored : "en";
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [localePhase, setLocalePhase] = useState<LocalePhase>("idle");
  const pendingLocaleRef = useRef<Locale | null>(null);

  useEffect(() => {
    setLocaleState(readStoredLocale());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  useEffect(() => {
    if (localePhase !== "leaving") return;

    const leaveTimer = window.setTimeout(() => {
      const nextLocale = pendingLocaleRef.current;
      if (!nextLocale) {
        setLocalePhase("idle");
        return;
      }

      setLocaleState(nextLocale);
      pendingLocaleRef.current = null;
      setLocalePhase("entering");
    }, LOCALE_LEAVE_MS);

    return () => window.clearTimeout(leaveTimer);
  }, [localePhase]);

  useEffect(() => {
    if (localePhase !== "entering") return;

    const enterTimer = window.setTimeout(() => {
      const pending = pendingLocaleRef.current;
      if (pending && pending !== locale) {
        setLocalePhase("leaving");
        return;
      }

      pendingLocaleRef.current = null;
      setLocalePhase("idle");
    }, LOCALE_ENTER_MS);

    return () => window.clearTimeout(enterTimer);
  }, [localePhase, locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale && localePhase === "idle") return;

      if (prefersReducedMotion()) {
        pendingLocaleRef.current = null;
        setLocalePhase("idle");
        setLocaleState(next);
        return;
      }

      pendingLocaleRef.current = next;
      if (localePhase === "idle") {
        setLocalePhase("leaving");
      }
    },
    [locale, localePhase],
  );

  const value = useMemo(
    () => ({
      locale,
      localePhase,
      isLocaleTransitioning: localePhase !== "idle",
      setLocale,
      t: messages[locale],
    }),
    [locale, localePhase, setLocale],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
