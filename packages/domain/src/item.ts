import type { Doc } from '@repo/backend/convex/_generated/dataModel';

/** How items are described to buyers. Shared by every app. */

type Item = Doc<'items'>;

export const conditionLabels: Record<Item['condition'], string> = {
  new: 'New',
  like_new: 'Like new',
  good: 'Good',
  fair: 'Fair',
};

/** What a buyer needs to take an item home. */
export const transportLabels: Record<Item['transport'], string> = {
  scooter: 'Fits on a scooter',
  car: 'Needs a car',
  pickup_truck: 'Needs a pickup truck',
};

export const categoryLabels: Record<Item['category'], string> = {
  furniture: 'Furniture',
  electronics: 'Electronics & computers',
  home_appliances: 'Home appliances',
  kitchen: 'Kitchen',
  household: 'Household & decor',
  sports: 'Sports & outdoor',
  other: 'Other',
};
