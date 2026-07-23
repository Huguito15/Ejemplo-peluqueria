"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useI18n, type Dictionary } from "@/lib/i18n";
import { useBookingModal } from "@/lib/booking-modal";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

const NAV_ITEMS: { key: keyof Dictionary["nav"]; href: string }[] = [
  { key: "inicio", href: "#inicio" },
  { key: "servicios", href: "#servicios" },
  { key: "galeria", href: "#galeria" },
  { key: "equipo", href: "#equipo" },
  { key: "opiniones", href: "#opiniones" },
  { key: "consejos", href: "#consejos" },
  { key: "contacto", href: "#contacto" },
];

export function Header() {
  const { dict } = useI18n();
  const { open } = useBookingModal();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const nav = dict.nav;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-ivory-100/90 shadow-card backdrop-blur-md dark:bg-plum-800/90"
          : "bg-transparent",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold-300 focus:px-4 focus:py-2 focus:text-plum-800"
      >
        {dict.common.skipToContent}
      </a>
      <div className="container-app flex h-16 items-center justify-between sm:h-20">
        <Link href="#inicio" className="font-display text-xl tracking-wide text-plum-600 dark:text-ivory-100 sm:text-2xl">
          GAL <span className="text-blush-500">NAILS</span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map(({ key, href }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-plum-600 dark:text-ivory-100/80 dark:hover:text-blush-300"
            >
              {nav[key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={open}
            className="rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-ivory-50 shadow-soft transition-transform hover:scale-[1.03] hover:bg-blush-600"
          >
            {nav.cta}
          </button>
        </div>

        <div className="flex items-center gap-1.5 lg:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={dict.common.menu}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-plum-600 hover:bg-plum-600/10 dark:text-ivory-100"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Principal (móvil)"
          className="border-t border-plum-600/10 bg-ivory-100 px-5 pb-6 pt-2 dark:border-ivory-100/10 dark:bg-plum-800 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-plum-600/10 dark:divide-ivory-100/10">
            {NAV_ITEMS.map(({ key, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 text-base font-medium text-ink dark:text-ivory-100"
                >
                  {nav[key]}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              open();
            }}
            className="mt-4 w-full rounded-full bg-blush-500 px-5 py-3 text-sm font-semibold text-ivory-50 shadow-soft"
          >
            {nav.cta}
          </button>
        </nav>
      )}
    </header>
  );
}
