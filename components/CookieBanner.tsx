"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCookieConsent } from "@/lib/cookies";
import { useI18n } from "@/lib/i18n";

export function CookieBanner() {
  const { dict } = useI18n();
  const { ready, consent, acceptAll, rejectAll, save } = useCookieConsent();
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const show = ready && consent === null;
  const c = dict.cookies;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label={c.title}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-plum-600/10 bg-ivory-50/95 p-4 shadow-[0_-8px_30px_-12px_rgba(36,28,31,0.25)] backdrop-blur-md dark:border-ivory-100/10 dark:bg-plum-800/95 sm:p-6"
        >
          <div className="container-app flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-lg text-plum-600 dark:text-ivory-100">{c.title}</p>
              <p className="mt-1 text-sm text-ink/70 dark:text-ivory-100/70">
                {c.text}{" "}
                <Link href="/legal/cookies" className="underline underline-offset-2">
                  {c.policyLink}
                </Link>
              </p>

              {customizing && (
                <div className="mt-3 space-y-2 rounded-xl bg-ivory-200/60 p-3 dark:bg-plum-700/60">
                  <label className="flex items-center justify-between gap-3 text-sm">
                    <span>
                      <span className="font-medium">{c.necessary}</span>
                      <span className="block text-xs text-ink/60 dark:text-ivory-100/60">{c.necessaryDesc}</span>
                    </span>
                    <input type="checkbox" checked disabled aria-label={c.necessary} className="h-5 w-5 accent-plum-600" />
                  </label>
                  <label className="flex items-center justify-between gap-3 text-sm">
                    <span>
                      <span className="font-medium">{c.analytics}</span>
                      <span className="block text-xs text-ink/60 dark:text-ivory-100/60">{c.analyticsDesc}</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={analytics}
                      onChange={(e) => setAnalytics(e.target.checked)}
                      aria-label={c.analytics}
                      className="h-5 w-5 accent-plum-600"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-3 text-sm">
                    <span>
                      <span className="font-medium">{c.marketing}</span>
                      <span className="block text-xs text-ink/60 dark:text-ivory-100/60">{c.marketingDesc}</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={marketing}
                      onChange={(e) => setMarketing(e.target.checked)}
                      aria-label={c.marketing}
                      className="h-5 w-5 accent-plum-600"
                    />
                  </label>
                </div>
              )}
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              {customizing ? (
                <button
                  type="button"
                  onClick={() => save({ analytics, marketing })}
                  className="rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-ivory-50 shadow-soft"
                >
                  {c.save}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setCustomizing(true)}
                    className="rounded-full border border-plum-600/30 px-5 py-2.5 text-sm font-semibold text-plum-600 dark:border-ivory-100/30 dark:text-ivory-100"
                  >
                    {c.customize}
                  </button>
                  <button
                    type="button"
                    onClick={rejectAll}
                    className="rounded-full border border-plum-600/30 px-5 py-2.5 text-sm font-semibold text-plum-600 dark:border-ivory-100/30 dark:text-ivory-100"
                  >
                    {c.rejectAll}
                  </button>
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-ivory-50 shadow-soft"
                  >
                    {c.acceptAll}
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
