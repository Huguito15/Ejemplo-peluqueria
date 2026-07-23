"use client";

import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/lib/theme";
import { LanguageProvider } from "@/lib/i18n";
import { CookieProvider } from "@/lib/cookies";
import { BookingModalProvider } from "@/lib/booking-modal";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CookieProvider>
          <BookingModalProvider>
            {/* reducedMotion="user" makes every Framer Motion animation in the
                tree respect the OS-level prefers-reduced-motion setting. */}
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
          </BookingModalProvider>
        </CookieProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
