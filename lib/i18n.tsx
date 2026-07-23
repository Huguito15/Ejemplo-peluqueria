"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import es from "@/content/dictionaries/es.json";
import ca from "@/content/dictionaries/ca.json";
import type { Locale } from "@/content/types";

export const dictionaries = { es, ca } as const;
export type Dictionary = typeof es;

const STORAGE_KEY = "gal-nails-locale";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dict: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    // localStorage/navigator are only available client-side, so the saved
    // locale preference can't be read during render — an effect is required.
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored === "es" || stored === "ca") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocaleState(stored);
      return;
    }
    // No preference saved yet: fall back to the browser language.
    const browserLang = window.navigator.language?.toLowerCase() ?? "";
    if (browserLang.startsWith("ca")) setLocaleState("ca");
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const value = useMemo(
    () => ({ locale, setLocale, dict: dictionaries[locale] }),
    [locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used within a LanguageProvider");
  return ctx;
}
