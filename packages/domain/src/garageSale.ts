/**
 * Labels and formatting for garage sale details, so every app words them the
 * same way. The keys follow the values in the backend schema.
 */

export const placeTypeLabels = {
  homestay: 'Homestay',
  guesthouse: 'Guesthouse',
  villa: 'Villa',
  apartment: 'Apartment',
  house: 'House',
  kos: 'Kos',
} as const;

export const moveTypeLabels = {
  leaving_bali: 'Leaving Bali',
  moving_within_bali: 'Moving within Bali',
} as const;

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
