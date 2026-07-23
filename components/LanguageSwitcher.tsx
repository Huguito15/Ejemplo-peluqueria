"use client";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/content/types";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "es", label: "ES" },
  { code: "ca", label: "CA" },
];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, dict } = useI18n();

  return (
    <div
      role="group"
      aria-label={dict.common.language}
      className={cn("flex items-center rounded-full border border-plum-600/20 p-0.5 dark:border-ivory-100/20", className)}
    >
      {LOCALES.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          aria-label={`${dict.common.language}: ${label}`}
          className={cn(
            "min-h-[36px] min-w-[44px] rounded-full px-2.5 py-1.5 text-xs font-semibold tracking-wide transition-colors",
            locale === code
              ? "bg-plum-600 text-ivory-100 dark:bg-blush-300 dark:text-plum-800"
              : "text-plum-600/70 hover:text-plum-600 dark:text-ivory-100/70 dark:hover:text-ivory-100",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
