"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Sparkles, Star, Award } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useBookingModal } from "@/lib/booking-modal";
import { business } from "@/content/business";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { OpenStatusBadge } from "./OpenStatusBadge";

const BADGE_ICONS = [Star, Award, Sparkles];

export function Hero() {
  const { dict } = useI18n();
  const { open } = useBookingModal();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const whatsappHref = `https://wa.me/${business.whatsappHref}?text=${encodeURIComponent(dict.whatsapp.defaultMessage)}`;

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-plum-800 sm:min-h-[92vh]"
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        {/* TODO foto real: sustituir por foto/vídeo del estudio y del equipo trabajando */}
        <PhotoPlaceholder
          label="Fachada y espacio interior del estudio GAL NAILS"
          tone="plum"
          captioned={false}
          className="h-[120%]"
          icon={Sparkles}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-plum-900/90 via-plum-900/60 to-plum-900/40" />

      <motion.div style={{ opacity }} className="container-app relative z-10 py-20 sm:py-32">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-3 inline-flex items-center gap-2 rounded-full bg-ivory-100/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blush-200 backdrop-blur-sm sm:mb-4"
          >
            {dict.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-3xl leading-[1.15] text-ivory-50 sm:text-5xl lg:text-6xl"
          >
            {dict.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-100/85 sm:mt-5 sm:text-lg"
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8"
          >
            <button
              type="button"
              onClick={open}
              className="rounded-full bg-blush-500 px-7 py-3.5 text-sm font-semibold text-ivory-50 shadow-soft transition-transform hover:scale-[1.03] hover:bg-blush-600 sm:text-base"
            >
              {dict.hero.ctaPrimary}
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ivory-100/40 px-7 py-3.5 text-sm font-semibold text-ivory-50 backdrop-blur-sm transition-colors hover:bg-ivory-100/10 sm:text-base"
            >
              <MessageCircle className="h-4 w-4" />
              {dict.hero.ctaSecondary}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <OpenStatusBadge />
            {dict.hero.badges.map((badge, i) => {
              const Icon = BADGE_ICONS[i % BADGE_ICONS.length];
              return (
                <span key={badge} className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory-100/80">
                  <Icon className="h-4 w-4 text-gold-300" />
                  {badge}
                </span>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
