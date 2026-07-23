"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { galleryItems, type GalleryCategory } from "@/content/gallery";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const CATEGORY_KEYS: (GalleryCategory | "todos")[] = ["todos", "manicura", "nailart", "pedicura", "antesdespues"];
const TONES = ["blush", "gold", "plum", "ivory"] as const;

export function GallerySection() {
  const { dict, locale } = useI18n();
  const [filter, setFilter] = useState<GalleryCategory | "todos">("todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "todos" ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter],
  );

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  const go = (dir: 1 | -1) => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + dir + filtered.length) % filtered.length);
  };

  return (
    <section id="galeria" className="bg-white py-20 dark:bg-plum-800 sm:py-28">
      <div className="container-app">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blush-600 dark:text-blush-300">
            {dict.gallery.eyebrow}
          </p>
          <h2 className="section-heading">{dict.gallery.title}</h2>
          <p className="mt-4 text-ink/70 dark:text-ivory-100/70">{dict.gallery.subtitle}</p>
        </Reveal>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CATEGORY_KEYS.map((key, i) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                filter === key
                  ? "bg-plum-600 text-ivory-100 dark:bg-blush-500"
                  : "bg-ivory-200 text-ink/70 hover:bg-ivory-300 dark:bg-plum-700 dark:text-ivory-100/70",
              )}
            >
              {dict.gallery.filters[i]}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 0.06}>
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                className="group relative block aspect-square w-full overflow-hidden rounded-2xl"
              >
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                  <PhotoPlaceholder label={item.label[locale]} tone={TONES[i % TONES.length]} captioned={false} />
                </div>
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-white">
                    <ZoomIn className="h-3.5 w-3.5" />
                    {item.label[locale]}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.label[locale]}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={dict.common.close}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Anterior"
              className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={current.id}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="aspect-[4/3] w-full max-w-2xl overflow-hidden rounded-2xl"
            >
              <PhotoPlaceholder label={current.label[locale]} tone="blush" />
            </motion.div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Siguiente"
              className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
