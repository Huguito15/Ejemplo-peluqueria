"use client";

import { useI18n } from "@/lib/i18n";
import { team } from "@/content/team";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { Reveal } from "./Reveal";
import { User } from "lucide-react";

export function TeamSection() {
  const { dict, locale } = useI18n();

  return (
    <section id="equipo" className="bg-white py-20 dark:bg-plum-800 sm:py-28">
      <div className="container-app">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blush-600 dark:text-blush-300">
            {dict.team.eyebrow}
          </p>
          <h2 className="section-heading">{dict.team.title}</h2>
          <p className="mt-4 text-ink/70 dark:text-ivory-100/70">{dict.team.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <div className="overflow-hidden rounded-2xl border border-plum-600/10 bg-ivory-50 shadow-card dark:border-ivory-100/10 dark:bg-plum-900">
                <div className="aspect-[4/5]">
                  {/* TODO foto real del equipo — ver /content/team.ts */}
                  <PhotoPlaceholder label={`Foto de ${member.name}`} tone={i % 2 === 0 ? "blush" : "gold"} icon={User} />
                </div>
                <div className="p-5">
                  <p className="font-display text-lg text-plum-600 dark:text-ivory-100">{member.name}</p>
                  <p className="mt-0.5 text-sm font-medium text-blush-600 dark:text-blush-300">
                    {member.role[locale]}
                  </p>
                  <p className="mt-0.5 text-xs text-ink/50 dark:text-ivory-100/50">{member.years[locale]}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70 dark:text-ivory-100/70">
                    {member.bio[locale]}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
