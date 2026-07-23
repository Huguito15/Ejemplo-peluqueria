"use client";

import Link from "next/link";
import { Camera, Users, MapPin, Phone, Mail, Music2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { business, dayOrder } from "@/content/business";

export function Footer() {
  const { dict } = useI18n();
  const year = new Date().getFullYear();
  const hasSocial = business.social.instagram || business.social.facebook || business.social.tiktok;

  return (
    <footer className="bg-plum-800 text-ivory-100/90">
      <div className="container-app grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <p className="font-display text-2xl text-ivory-100">
            GAL <span className="text-blush-300">NAILS</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory-100/70">{dict.footer.about}</p>
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ivory-100/50">
              {dict.footer.socialTitle}
            </p>
            {hasSocial ? (
              <div className="flex gap-3">
                {business.social.instagram && (
                  <a href={business.social.instagram} aria-label="Instagram" className="text-ivory-100/70 hover:text-blush-300">
                    <Camera className="h-5 w-5" />
                  </a>
                )}
                {business.social.facebook && (
                  <a href={business.social.facebook} aria-label="Facebook" className="text-ivory-100/70 hover:text-blush-300">
                    <Users className="h-5 w-5" />
                  </a>
                )}
                {business.social.tiktok && (
                  <a href={business.social.tiktok} aria-label="TikTok" className="text-ivory-100/70 hover:text-blush-300">
                    <Music2 className="h-5 w-5" />
                  </a>
                )}
              </div>
            ) : (
              <p className="text-sm italic text-ivory-100/50">{dict.footer.socialPending}</p>
            )}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ivory-100/50">
            {dict.footer.linksTitle}
          </p>
          <ul className="space-y-2 text-sm">
            {(
              [
                ["inicio", "#inicio"],
                ["servicios", "#servicios"],
                ["galeria", "#galeria"],
                ["equipo", "#equipo"],
                ["opiniones", "#opiniones"],
                ["consejos", "#consejos"],
                ["contacto", "#contacto"],
              ] as const
            ).map(([key, href]) => (
              <li key={href}>
                <a href={href} className="text-ivory-100/70 hover:text-blush-300">
                  {dict.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ivory-100/50">
            {dict.footer.hoursTitle}
          </p>
          <ul className="space-y-1.5 text-sm text-ivory-100/70">
            {dayOrder.map((day) => {
              const slots = business.hours[day];
              return (
                <li key={day} className="flex justify-between gap-4">
                  <span>{dict.contact.days[day]}</span>
                  <span className="text-right">
                    {slots.length === 0
                      ? dict.contact.closed
                      : slots.map((s) => s.join("–")).join(" / ")}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ivory-100/50">
            {dict.footer.contactTitle}
          </p>
          <ul className="space-y-2.5 text-sm text-ivory-100/70">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blush-300" />
              <span>{business.address.full}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-blush-300" />
              <a href={`tel:${business.phoneHref}`} className="hover:text-blush-300">
                {business.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-blush-300" />
              <a href={`mailto:${business.email}`} className="hover:text-blush-300">
                {business.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory-100/10">
        <div className="container-app flex flex-col items-center justify-between gap-3 py-6 text-xs text-ivory-100/50 sm:flex-row">
          <p>
            © {year} {business.name}. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <Link href="/legal/aviso-legal" className="hover:text-blush-300">
              {dict.footer.legal.notice}
            </Link>
            <Link href="/legal/privacidad" className="hover:text-blush-300">
              {dict.footer.legal.privacy}
            </Link>
            <Link href="/legal/cookies" className="hover:text-blush-300">
              {dict.footer.legal.cookies}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
