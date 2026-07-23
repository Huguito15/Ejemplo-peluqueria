import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";

// TODO(email real): conectar con un proveedor de email transaccional
// (Resend, SendGrid, etc.) para enviar este formulario a `business.email`.
// De momento el envío solo se valida y se registra en el log del servidor.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // TODO: await resend.emails.send({ to: business.email, ... })
  console.log("[contact] nuevo mensaje recibido:", parsed.data);

  return NextResponse.json({ ok: true });
}
