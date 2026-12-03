// "Break time": orders placed during the lunch break in Bangkok (12:00–13:00, UTC+7) ship free.
// Sample shop policy for the demo store.
export const BREAK_START = 12 * 60; // minutes after midnight, Bangkok time
export const BREAK_END = 13 * 60;
export const SHIPPING = 60;
export const FREE_OVER = 2500;

const BKK_OFFSET_MIN = 7 * 60;

/** Minutes after midnight in Bangkok for a given instant. */
export function bangkokMinutes(now: Date): number {
  const utc = now.getUTCHours() * 60 + now.getUTCMinutes() + now.getUTCSeconds() / 60;
  return (utc + BKK_OFFSET_MIN) % (24 * 60);
}

export type BreakState =
  | { on: true; minutesLeft: number }
  | { on: false; minutesUntil: number };

export function breakState(now: Date): BreakState {
  const m = bangkokMinutes(now);
  if (m >= BREAK_START && m < BREAK_END) return { on: true, minutesLeft: BREAK_END - m };
  const until = m < BREAK_START ? BREAK_START - m : 24 * 60 - m + BREAK_START;
  return { on: false, minutesUntil: until };
}

export function shippingFor(subtotal: number, now: Date): number {
  if (subtotal === 0) return 0;
  if (subtotal >= FREE_OVER) return 0;
  return breakState(now).on ? 0 : SHIPPING;
}

/** "2 hr 05 min" / "18 min" */
export function formatSpan(minutes: number): string {
  const total = Math.max(0, Math.ceil(minutes));
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h ? `${h} hr ${String(m).padStart(2, "0")} min` : `${m} min`;
}
