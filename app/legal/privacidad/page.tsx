import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { business } from "@/content/business";

export const metadata: Metadata = { title: "Política de privacidad" };

// TODO: revisar este texto con un asesor legal/DPO antes de publicar.
export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        En {business.name} tratamos los datos personales que nos facilitas a través del formulario de
        contacto y de reserva de citas con la única finalidad de responder a tu solicitud y gestionar tu
        cita, de acuerdo con el Reglamento (UE) 2016/679 (RGPD) y la LOPDGDD.
      </p>
      <h2>Responsable del tratamiento</h2>
      <p>
        {business.legalName}, {business.address.full}, {business.email}.
      </p>
      <h2>Finalidad</h2>
      <p>
        Gestionar tus consultas y solicitudes de cita, y enviarte comunicaciones relacionadas con el
        servicio solicitado.
      </p>
      <h2>Legitimación</h2>
      <p>Consentimiento de la persona interesada al enviar el formulario.</p>
      <h2>Conservación</h2>
      <p>
        Los datos se conservarán mientras exista una relación con el centro y, posteriormente, durante los
        plazos legales aplicables.
      </p>
      <h2>Derechos</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y
        portabilidad escribiendo a {business.email}.
      </p>
    </LegalPage>
  );
}
