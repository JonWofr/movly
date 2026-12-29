/**
 * How much time a garage sale has left and how urgent that is.
 * Shared by every app, so web and mobile show the same deadlines.
 */

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

/** Less than 3 days left. */
export const URGENT_BEFORE_MS = 3 * DAY_MS;
/** Less than a week left. */
export const SOON_BEFORE_MS = 7 * DAY_MS;

export type Urgency = 'urgent' | 'soon' | 'calm';

/** Milliseconds until `endsAt`; 0 once it has passed. */
export function msLeft(endsAt: number, now: number): number {
  return Math.max(0, endsAt - now);
}

export function hasEnded(endsAt: number, now: number): boolean {
  return endsAt <= now;
}

export function urgencyOf(endsAt: number, now: number): Urgency {
  const left = msLeft(endsAt, now);
  if (left < URGENT_BEFORE_MS) return 'urgent';
  if (left < SOON_BEFORE_MS) return 'soon';
  return 'calm';
}

/** Whole days and remaining whole hours left, e.g. `{ days: 2, hours: 3 }`. */
export function timeLeft(
  endsAt: number,
  now: number,
): { days: number; hours: number } {
  const totalHours = Math.floor(msLeft(endsAt, now) / HOUR_MS);
  return { days: Math.floor(totalHours / 24), hours: totalHours % 24 };
}

/** Time left as days and hours, e.g. `2d 03h`. */
export function formatTimeLeft(endsAt: number, now: number): string {
  const { days, hours } = timeLeft(endsAt, now);
  return `${days}d ${String(hours).padStart(2, '0')}h`;
}

/** Time left in words for screen readers, e.g. `2 days 3 hours left`. */
export function describeTimeLeft(endsAt: number, now: number): string {
  const { days, hours } = timeLeft(endsAt, now);
  const plural = (n: number, unit: string) =>
    `${n} ${unit}${n === 1 ? '' : 's'}`;
  return `${plural(days, 'day')} ${plural(hours, 'hour')} left`;
}

/**
 * Short time left for a sale badge: days and hours while urgent, e.g.
 * `2d 03h`, otherwise rounded to days, e.g. `5 days`.
 */
export function formatTimeLeftShort(endsAt: number, now: number): string {
  if (urgencyOf(endsAt, now) === 'urgent') return formatTimeLeft(endsAt, now);
  const days = Math.round(msLeft(endsAt, now) / DAY_MS);
  return `${days} ${days === 1 ? 'day' : 'days'}`;
}
