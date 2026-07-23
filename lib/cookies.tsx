"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CookieConsent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

const STORAGE_KEY = "gal-nails-cookie-consent";

const DEFAULT_CONSENT: CookieConsent = { necessary: true, analytics: false, marketing: false };

type CookieContextValue = {
  /** true once we've checked localStorage on the client */
  ready: boolean;
  /** null = the visitor hasn't made a choice yet (show the banner) */
  consent: CookieConsent | null;
  acceptAll: () => void;
  rejectAll: () => void;
  save: (partial: Pick<CookieConsent, "analytics" | "marketing">) => void;
};

const CookieContext = createContext<CookieContextValue | null>(null);

export function CookieProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<CookieConsent | null>(null);

  useEffect(() => {
    // localStorage is only available client-side, so the stored consent
    // can't be read during render — an effect is required here.
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConsent(stored ? (JSON.parse(stored) as CookieConsent) : null);
    } catch {
      setConsent(null);
    } finally {
      setReady(true);
    }
  }, []);

  const persist = (next: CookieConsent) => {
    setConsent(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const value = useMemo<CookieContextValue>(
    () => ({
      ready,
      consent,
      acceptAll: () => persist({ necessary: true, analytics: true, marketing: true }),
      rejectAll: () => persist({ ...DEFAULT_CONSENT }),
      save: (partial: Pick<CookieConsent, "analytics" | "marketing">) =>
        persist({ necessary: true, ...partial }),
    }),
    [ready, consent],
  );

  return <CookieContext.Provider value={value}>{children}</CookieContext.Provider>;
}

export function useCookieConsent() {
  const ctx = useContext(CookieContext);
  if (!ctx) throw new Error("useCookieConsent must be used within a CookieProvider");
  return ctx;
}
