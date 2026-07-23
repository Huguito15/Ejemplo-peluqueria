import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/schemas";

// TODO(reservas reales): conectar con el sistema de reservas/calendario real
// del centro (o con la herramienta externa que use el cliente, ej. Calendly
// / Cal.com / Booksy) y con un proveedor de email/WhatsApp para confirmar la
// cita automáticamente. De momento el envío solo se valida y se registra en
// el log del servidor.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  console.log("[booking] nueva solicitud de cita:", parsed.data);

  return NextResponse.json({ ok: true });
}
