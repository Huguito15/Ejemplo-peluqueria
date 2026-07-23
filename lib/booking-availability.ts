import { business, dayOrder } from "@/content/business";

// ---------------------------------------------------------------------------
// TODO(backend real): esta disponibilidad es una simulación en el propio
// cliente para poder demostrar el flujo de reserva. Antes de publicar, hay
// que conectarlo a un sistema real de reservas/calendario (o a la
// herramienta externa que use el cliente) para que solo se puedan elegir
// huecos realmente libres.
// ---------------------------------------------------------------------------

const SLOT_MINUTES = 30;

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function minutesToLabel(mins: number) {
  const h = Math.floor(mins / 60)
    .toString()
    .padStart(2, "0");
  const m = (mins % 60).toString().padStart(2, "0");
  return `${h}:${m}`;
}

/** Deterministic pseudo-random "already booked" slots so demo data stays stable per date. */
function seededRandom(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return h / 0xffffffff;
  };
}

export function getNextDays(count: number): Date[] {
  const days: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
}

export function dayKey(date: Date) {
  return dayOrder[(date.getDay() + 6) % 7];
}

export function isBusinessDay(date: Date) {
  return (business.hours[dayKey(date)] ?? []).length > 0;
}

export function getSlotsForDate(date: Date): string[] {
  const slots = business.hours[dayKey(date)] ?? [];
  const all: number[] = [];
  for (const [start, end] of slots) {
    for (let t = toMinutes(start); t + SLOT_MINUTES <= toMinutes(end); t += SLOT_MINUTES) {
      all.push(t);
    }
  }

  const rand = seededRandom(date.toDateString());
  const isToday = date.toDateString() === new Date().toDateString();
  const nowMinutes = new Date().getHours() * 60 + new Date().getMinutes();

  return all
    .filter((m) => !isToday || m > nowMinutes)
    .filter(() => rand() > 0.28) // simulate ~28% of slots already booked
    .map(minutesToLabel);
}
