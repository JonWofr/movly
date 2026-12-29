/**
 * Labels and formatting for garage sale details, so every app words them the
 * same way. Place type labels are in `placeTypes.ts`.
 */

import type { moveTypes } from '@repo/backend/convex/model/garageSales';

export type MoveType = (typeof moveTypes)[number];

export const moveTypeLabels: Record<MoveType, string> = {
  leaving_bali: 'Leaving Bali',
  moving_within_bali: 'Moving within Bali',
};

const calendarDate = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  // The date has no time, so it's formatted as is, in any time zone.
  timeZone: 'UTC',
});

/** Formats a `YYYY-MM-DD` calendar date, e.g. `Sat 21 Nov`. */
export function formatCalendarDate(date: string): string {
  return calendarDate.format(new Date(`${date}T00:00:00Z`));
}
