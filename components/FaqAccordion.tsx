"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const { dict } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="bg-white py-20 dark:bg-plum-800 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="container-app max-w-3xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blush-600 dark:text-blush-300">
            {dict.faq.eyebrow}
          </p>
          <h2 className="section-heading">{dict.faq.title}</h2>
          <p className="mt-4 text-ink/70 dark:text-ivory-100/70">{dict.faq.subtitle}</p>
        </Reveal>

        <div className="mt-10 divide-y divide-plum-600/10 dark:divide-ivory-100/10">
          {dict.faq.items.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="py-2">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-base font-semibold text-ink dark:text-ivory-100">{item.q}</span>
                    <ChevronDown
                      aria-hidden
                      className={cn(
                        "h-5 w-5 shrink-0 text-blush-600 transition-transform duration-300 dark:text-blush-300",
                        open && "rotate-180",
                      )}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-in-out",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-4 pr-8 text-sm leading-relaxed text-ink/70 dark:text-ivory-100/70">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
