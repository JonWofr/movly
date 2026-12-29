/**
 * How each type of place is shown to people: its name and what is typically
 * sold when someone leaves one. Shared by every app, so web and mobile use the
 * same wording.
 */

import type { placeTypes } from '@repo/backend/convex/model/garageSales';

export type PlaceType = (typeof placeTypes)[number];

export const placeTypeLabels: Record<PlaceType, string> = {
  homestay: 'Homestay',
  guesthouse: 'Guesthouse',
  villa: 'Villa',
  apartment: 'Apartment',
  house: 'House',
  kos: 'Kos',
};

/** Typical items in a garage sale from this type of place. */
export const placeTypeExamples: Record<PlaceType, string> = {
  homestay: 'Desks, chairs, fans, kitchen basics',
  guesthouse: 'Kitchen things, decorations, fans',
  villa: 'Sofas, dining sets, appliances, pool gear',
  apartment: 'Beds, washers, TVs, storage',
  house: 'Whole households, garden tools',
  kos: 'Mattresses, fans, rice cookers',
};
