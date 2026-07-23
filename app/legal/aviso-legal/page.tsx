import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { business } from "@/content/business";

export const metadata: Metadata = { title: "Aviso legal" };

// TODO: revisar este texto con un asesor legal antes de publicar y completar
// los datos fiscales reales (NIF, forma jurídica, datos registrales).
export default function AvisoLegalPage() {
  return (
    <LegalPage title="Aviso legal">
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y Comercio
        Electrónico (LSSICE), se informa de los siguientes datos: el titular de este sitio web es{" "}
        <strong>{business.legalName}</strong>, con domicilio en {business.address.full}. TODO: completar
        NIF/CIF y datos registrales reales.
      </p>
      <h2>Objeto</h2>
      <p>
        Este sitio web tiene como finalidad informar sobre los servicios de manicura, pedicura y nail art
        de {business.name}, así como facilitar la solicitud de citas y el contacto con el centro.
      </p>
      <h2>Condiciones de uso</h2>
      <p>
        El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación de las
        condiciones incluidas en este aviso legal.
      </p>
      <h2>Propiedad intelectual</h2>
      <p>
        Los contenidos de este sitio web (textos, imágenes, diseño) son propiedad de {business.name} o de
        terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual.
      </p>
      <h2>Contacto</h2>
      <p>
        Puedes contactar con nosotras en {business.email} o en el teléfono {business.phone}.
      </p>
    </LegalPage>
  );
}
