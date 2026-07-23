"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "gal-nails-preloader-shown";

/** Brief branded intro shown only once per browser session, first paint only. */
export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const alreadyShown = window.sessionStorage.getItem(SESSION_KEY);
    if (alreadyShown) return;

    // sessionStorage is only available client-side, so this first-mount
    // check can't be resolved during render — an effect is required here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(true);
    window.sessionStorage.setItem(SESSION_KEY, "1");
    const timer = window.setTimeout(() => setVisible(false), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-plum-600"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-display text-4xl tracking-wide text-ivory-100 sm:text-5xl">
              GAL <span className="text-gold-300">NAILS</span>
            </span>
            <motion.span
              className="h-px w-24 bg-gold-300/70"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
