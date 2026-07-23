"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ExternalLink } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { business } from "@/content/business";
import { reviews } from "@/content/reviews";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5500;

export function TestimonialsCarousel() {
  const { dict } = useI18n();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const next = () => setIndex((i) => (i + 1) % reviews.length);
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const review = reviews[index];

  return (
    <section id="opiniones" className="bg-ivory-100 py-20 dark:bg-plum-900 sm:py-28">
      <div className="container-app">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blush-600 dark:text-blush-300">
            {dict.testimonials.eyebrow}
          </p>
          <h2 className="section-heading">{dict.testimonials.title}</h2>
          <p className="mt-4 text-ink/70 dark:text-ivory-100/70">{dict.testimonials.subtitle}</p>
        </Reveal>

        <div
          className="relative mx-auto mt-12 max-w-2xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(delta) > 40) (delta > 0 ? prev : next)();
            touchStartX.current = null;
          }}
        >
          <div className="overflow-hidden rounded-3xl bg-white p-8 shadow-soft dark:bg-plum-800 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div className="flex items-center gap-1" aria-label={`${review.rating} de 5 estrellas`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-4 w-4",
                        i < review.rating ? "fill-gold-300 text-gold-300" : "text-ink/15 dark:text-ivory-100/15",
                      )}
                    />
                  ))}
                </div>
                <p className="mt-4 text-lg leading-relaxed text-ink/85 dark:text-ivory-100/85">
                  “{review.text}”
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush-500/20 font-display text-blush-700 dark:text-blush-300">
                    {review.initial}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-plum-600 dark:text-ivory-100">{review.name}</p>
                    {review.service && (
                      <p className="text-xs text-ink/50 dark:text-ivory-100/50">{review.service}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Reseña anterior"
            className="absolute -left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-plum-600 shadow-card hover:bg-blush-500 hover:text-white dark:bg-plum-700 dark:text-ivory-100 sm:-left-5 sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Siguiente reseña"
            className="absolute -right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-plum-600 shadow-card hover:bg-blush-500 hover:text-white dark:bg-plum-700 dark:text-ivory-100 sm:-right-5 sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2 sm:hidden">
              <button type="button" onClick={prev} aria-label="Reseña anterior" className="rounded-full bg-white p-2 shadow-card dark:bg-plum-700">
                <ChevronLeft className="h-4 w-4 text-plum-600 dark:text-ivory-100" />
              </button>
              <button type="button" onClick={next} aria-label="Siguiente reseña" className="rounded-full bg-white p-2 shadow-card dark:bg-plum-700">
                <ChevronRight className="h-4 w-4 text-plum-600 dark:text-ivory-100" />
              </button>
            </div>
            <p className="text-xs font-medium text-ink/50 dark:text-ivory-100/50">
              {index + 1} / {reviews.length}
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href={business.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum-600 underline underline-offset-4 dark:text-blush-300"
          >
            {dict.testimonials.cta}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
