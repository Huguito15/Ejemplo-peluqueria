"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { business } from "@/content/business";
import { useI18n } from "@/lib/i18n";
import { useCookieConsent } from "@/lib/cookies";
import { cn } from "@/lib/utils";

export function WhatsAppButton() {
  const { dict } = useI18n();
  const { ready, consent } = useCookieConsent();
  const [visible, setVisible] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);

  // Cookie banner sits at the bottom too — lift the button above it instead
  // of letting them overlap.
  const cookieBannerShowing = ready && consent === null;

  useEffect(() => {
    const showTimer = window.setTimeout(() => setVisible(true), 1200);
    const bubbleTimer = window.setTimeout(() => setBubbleOpen(true), 2600);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(bubbleTimer);
    };
  }, []);

  const href = `https://wa.me/${business.whatsappHref}?text=${encodeURIComponent(dict.whatsapp.defaultMessage)}`;

  return (
    <div
      className={cn(
        "fixed right-4 z-40 flex flex-col items-end gap-2 transition-[bottom] duration-300 sm:right-6",
        cookieBannerShowing ? "bottom-[6.5rem] sm:bottom-28" : "bottom-4 sm:bottom-6",
      )}
    >
      <AnimatePresence>
        {visible && bubbleOpen && !bubbleDismissed && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[220px] rounded-2xl rounded-br-sm bg-white px-4 py-3 text-sm text-ink shadow-card dark:bg-plum-700 dark:text-ivory-100"
          >
            <button
              type="button"
              aria-label={dict.common.close}
              onClick={() => setBubbleDismissed(true)}
              className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-plum-600 text-ivory-100 shadow-soft"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            {dict.whatsapp.tooltip}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {visible && (
          <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dict.whatsapp.ariaLabel}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft"
          >
            <MessageCircle className="h-7 w-7" fill="white" strokeWidth={0} />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
