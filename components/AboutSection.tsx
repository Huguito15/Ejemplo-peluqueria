"use client";

import { useI18n } from "@/lib/i18n";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { Reveal } from "./Reveal";
import { Heart } from "lucide-react";

export function AboutSection() {
  const { dict } = useI18n();

  return (
    <section className="bg-ivory-100 py-20 dark:bg-plum-900 sm:py-28">
      <div className="container-app grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blush-600 dark:text-blush-300">
            {dict.about.eyebrow}
          </p>
          <h2 className="section-heading">{dict.about.title}</h2>
          <div className="mt-5 space-y-4 text-ink/75 dark:text-ivory-100/75">
            {dict.about.paragraphs.map((p) => (
              <p key={p} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {dict.about.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-plum-600 dark:text-blush-300">{stat.value}</p>
                <p className="mt-1 text-xs leading-snug text-ink/60 dark:text-ivory-100/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="order-1 aspect-[4/5] overflow-hidden rounded-3xl lg:order-2" delay={0.1}>
          {/* TODO foto real: equipo de GAL NAILS trabajando en el estudio */}
          <PhotoPlaceholder label="El equipo de GAL NAILS en el estudio" tone="gold" icon={Heart} />
        </Reveal>
      </div>
    </section>
  );
}
