import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CookieBanner } from "@/components/CookieBanner";
import { BookingModal } from "@/components/BookingModal";
import { Analytics } from "@/components/Analytics";
import { themeInitScript } from "@/lib/theme";
import { business } from "@/content/business";
import esDict from "@/content/dictionaries/es.json";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://www.galnails.es"; // TODO: sustituir por el dominio real de producción

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: esDict.meta.title,
    template: `%s | ${business.name}`,
  },
  description: esDict.meta.description,
  keywords: [
    "manicura Santa Coloma de Gramenet",
    "pedicura Santa Coloma de Gramenet",
    "uñas de gel Barcelona",
    "uñas acrílicas Barcelona",
    "nail art Santa Coloma",
    "manicura rusa Barcelona",
  ],
  alternates: {
    canonical: "/",
    languages: {
      es: "/",
      ca: "/",
    },
  },
  openGraph: {
    title: esDict.meta.title,
    description: esDict.meta.description,
    url: siteUrl,
    siteName: business.name,
    locale: "es_ES",
    type: "website",
    images: [{ url: "/images/og-cover.svg", width: 1200, height: 630, alt: business.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: esDict.meta.title,
    description: esDict.meta.description,
  },
  robots: { index: true, follow: true },
};

const dayNameEn: Record<string, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  name: business.name,
  image: `${siteUrl}/images/og-cover.svg`,
  "@id": siteUrl,
  url: siteUrl,
  telephone: business.phoneHref,
  email: business.email,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    postalCode: business.address.postalCode,
    addressRegion: business.address.province,
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.geo.lat,
    longitude: business.geo.lng,
  },
  openingHoursSpecification: Object.entries(business.hours).flatMap(([day, slots]) =>
    slots.map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${dayNameEn[day]}`,
      opens,
      closes,
    })),
  ),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "127",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <Providers>
          <Preloader />
          <Analytics />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <CookieBanner />
          <BookingModal />
        </Providers>
      </body>
    </html>
  );
}
