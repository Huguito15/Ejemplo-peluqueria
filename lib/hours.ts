import { business, dayOrder } from "@/content/business";

export type OpenStatus = {
  isOpen: boolean;
  changesAt: string | null; // "HH:MM" when it opens or closes next
};

const dayKeyFromDate = (date: Date): (typeof dayOrder)[number] => {
  // JS getDay(): 0=Sunday..6=Saturday
  const idx = (date.getDay() + 6) % 7; // convert to 0=Monday..6=Sunday
  return dayOrder[idx];
};

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Computes whether GAL NAILS is open right now based on `business.hours`,
 * plus the next opening/closing time so the UI can show "Cierra a las 20:00"
 * or "Abre a las 10:00".
 */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const todayKey = dayKeyFromDate(now);
  const todaySlots = business.hours[todayKey] ?? [];

  for (const [start, end] of todaySlots) {
    const startM = toMinutes(start);
    const endM = toMinutes(end);
    if (nowMinutes >= startM && nowMinutes < endM) {
      return { isOpen: true, changesAt: end };
    }
  }

  // Not open now — find the next slot (today, later; or upcoming days).
  const upcomingToday = todaySlots.find(([start]) => toMinutes(start) > nowMinutes);
  if (upcomingToday) {
    return { isOpen: false, changesAt: upcomingToday[0] };
  }

  const todayIdx = dayOrder.indexOf(todayKey);
  for (let offset = 1; offset <= 7; offset++) {
    const nextKey = dayOrder[(todayIdx + offset) % 7];
    const slots = business.hours[nextKey] ?? [];
    if (slots.length > 0) {
      return { isOpen: false, changesAt: slots[0][0] };
    }
  }

  return { isOpen: false, changesAt: null };
}
