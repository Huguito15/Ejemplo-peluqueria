import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { business } from "@/content/business";

export const metadata: Metadata = { title: "Política de cookies" };

export default function CookiesPage() {
  return (
    <LegalPage title="Política de cookies">
      <p>
        Este sitio web utiliza cookies propias y de terceros para su correcto funcionamiento, para fines
        analíticos y, si das tu consentimiento, para mostrarte contenido personalizado.
      </p>
      <h2>Cookies necesarias</h2>
      <p>
        Imprescindibles para el funcionamiento básico de la web (por ejemplo, para recordar tu idioma, tu
        tema claro/oscuro o tu decisión sobre esta misma política). Siempre están activas.
      </p>
      <h2>Cookies analíticas</h2>
      <p>
        Nos permiten conocer cómo interactúan las visitantes con la web para poder mejorarla. Solo se
        activan si das tu consentimiento.
      </p>
      <h2>Cookies de marketing</h2>
      <p>
        Se utilizan para mostrar contenido y anuncios más relevantes. Solo se activan si das tu
        consentimiento.
      </p>
      <h2>Cómo gestionar tus preferencias</h2>
      <p>
        Puedes cambiar tu elección en cualquier momento borrando las cookies del navegador o volviendo a
        abrir el panel de preferencias desde el aviso de cookies.
      </p>
      <h2>Contacto</h2>
      <p>Para cualquier duda sobre esta política, escríbenos a {business.email}.</p>
    </LegalPage>
  );
}
