"use client";

import Script from "next/script";
import { useCookieConsent } from "@/lib/cookies";
import { business } from "@/content/business";

/**
 * Analytics / marketing pixels.
 * TODO: rellenar `business.analytics.googleAnalyticsId` / `metaPixelId` con
 * los IDs reales cuando el cliente los facilite. Los scripts solo se cargan
 * si la visitante ha dado su consentimiento (RGPD) y hay un ID configurado.
 */
export function Analytics() {
  const { consent } = useCookieConsent();
  const canLoadAnalytics = consent?.analytics && business.analytics.googleAnalyticsId;
  const canLoadMarketing = consent?.marketing && business.analytics.metaPixelId;

  return (
    <>
      {canLoadAnalytics && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${business.analytics.googleAnalyticsId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${business.analytics.googleAnalyticsId}');
            `}
          </Script>
        </>
      )}

      {canLoadMarketing && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
            document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${business.analytics.metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}
