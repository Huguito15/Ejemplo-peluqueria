"use client";

import { Sparkles, Gem, Palette, Footprints, Eye, HeartHandshake, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { serviceCategories } from "@/content/services";
import { Reveal } from "./Reveal";

const ICONS: Record<string, LucideIcon> = { Sparkles, Gem, Palette, Footprints, Eye, HeartHandshake };

export function ServicesSection() {
  const { dict, locale } = useI18n();

  return (
    <section id="servicios" className="bg-ivory-100 py-20 dark:bg-plum-900 sm:py-28">
      <div className="container-app">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blush-600 dark:text-blush-300">
            {dict.services.eyebrow}
          </p>
          <h2 className="section-heading">{dict.services.title}</h2>
          <p className="mt-4 text-ink/70 dark:text-ivory-100/70">{dict.services.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((category, i) => {
            const Icon = ICONS[category.icon];
            return (
              <Reveal key={category.id} delay={(i % 3) * 0.08}>
                <div className="h-full rounded-2xl border border-plum-600/10 bg-white p-6 shadow-card transition-transform hover:-translate-y-1 dark:border-ivory-100/10 dark:bg-plum-800">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-blush-500/15 text-blush-600 dark:text-blush-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl text-plum-600 dark:text-ivory-100">
                    {category.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink/60 dark:text-ivory-100/60">
                    {category.description[locale]}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-plum-600/10 pt-4 dark:border-ivory-100/10">
                    {category.items.map((item) => (
                      <li key={item.name[locale]} className="flex items-baseline justify-between gap-3 text-sm">
                        <span className="text-ink/80 dark:text-ivory-100/80">{item.name[locale]}</span>
                        <span className="shrink-0 font-semibold text-plum-600 dark:text-blush-300">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-ink/50 dark:text-ivory-100/50">{dict.services.priceNote}</p>
      </div>
    </section>
  );
}
