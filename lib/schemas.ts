import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Introduce tu nombre completo."),
  email: z.string().trim().email("Introduce un email válido."),
  phone: z
    .string()
    .trim()
    .min(9, "Introduce un teléfono válido.")
    .regex(/^[+\d\s()-]+$/, "Introduce un teléfono válido."),
  reason: z.enum(["appointment", "general"]),
  message: z.string().trim().min(10, "Cuéntanos un poco más (mínimo 10 caracteres)."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const bookingSchema = z.object({
  service: z.string().trim().min(1, "Elige un servicio."),
  date: z.string().trim().min(1, "Elige una fecha."),
  time: z.string().trim().min(1, "Elige una hora."),
  name: z.string().trim().min(2, "Introduce tu nombre."),
  phone: z
    .string()
    .trim()
    .min(9, "Introduce un teléfono válido.")
    .regex(/^[+\d\s()-]+$/, "Introduce un teléfono válido."),
  email: z.string().trim().email("Introduce un email válido."),
  notes: z.string().trim().optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
