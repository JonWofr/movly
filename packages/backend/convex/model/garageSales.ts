import { v } from 'convex/values';

import type { Doc } from '../_generated/dataModel';

/**
 * The values each field of a garage sale or item can take. The lists are
 * exported so that apps can build filters and labels from the same source.
 */

export const placeTypes = [
  'homestay',
  'guesthouse',
  'villa',
  'apartment',
  'house',
  'kos',
] as const;

export const moveTypes = ['leaving_bali', 'moving_within_bali'] as const;

/** Follows the landing page's category list. */
export const categories = [
  'furniture',
  'electronics',
  'home_appliances',
  'kitchen',
  'household',
  'sports',
  'other',
] as const;

export const conditions = ['new', 'like_new', 'good', 'fair'] as const;

/** The smallest vehicle an item fits on. */
export const transports = ['scooter', 'car', 'pickup_truck'] as const;

/** Picks the placeholder picture of an item until photos exist. */
export const itemTypes = [
  'desk',
  'chair',
  'monitor',
  'sofa',
  'table',
  'bed',
  'shelf',
  'lamp',
  'plant',
  'fan',
  'fridge',
  'washer',
  'tv',
  'router',
  'blender',
  'cookware',
  'surfboard',
  'yoga_mat',
  'other',
] as const;

export const itemStatuses = ['available', 'reserved', 'sold'] as const;

function literals<T extends string>(values: readonly [T, T, ...T[]]) {
  const [first, second, ...rest] = values.map((value) => v.literal(value));
  return v.union(first!, second!, ...rest);
}

export const placeType = literals(placeTypes);
export const moveType = literals(moveTypes);
export const category = literals(categories);
export const condition = literals(conditions);
export const transport = literals(transports);
export const itemType = literals(itemTypes);
export const itemStatus = literals(itemStatuses);

export const garageSaleFields = {
  title: v.string(),
  /** Short area name, e.g. "Jimbaran". */
  area: v.string(),
  /** When the sale ends, in milliseconds since the Unix epoch. */
  endsAt: v.number(),
  /** Price for all available items together, in whole Rupiah. */
  wholeSalePrice: v.number(),
  placeType,
  /** Size of the place, e.g. "Studio", "1 bedroom", "3 bedrooms", "1 room". */
  placeSize: v.string(),
  moveType,
  /** Calendar date in Bali (WITA, UTC+8), formatted as YYYY-MM-DD. */
  moveOutDate: v.string(),
  /** Identifies a sample sale so that refreshing updates it instead of adding a copy. */
  sampleKey: v.optional(v.string()),
};

export const itemFields = {
  garageSaleId: v.id('garageSales'),
  name: v.string(),
  /** In whole Rupiah. */
  price: v.number(),
  category,
  condition,
  transport,
  itemType,
  status: itemStatus,
};

type ItemLike = Pick<Doc<'items'>, 'price' | 'status'>;

/** Number of items in a sale, including sold ones. */
export function itemCount(items: readonly ItemLike[]): number {
  return items.length;
}

export function soldCount(items: readonly ItemLike[]): number {
  return items.filter((item) => item.status === 'sold').length;
}

/**
 * How much buyers save with the whole-sale price compared to buying every
 * available item on its own, in whole percent. Reserved and sold items don't
 * count.
 */
export function savingsPercent(
  wholeSalePrice: number,
  items: readonly ItemLike[],
): number {
  const separately = items
    .filter((item) => item.status === 'available')
    .reduce((sum, item) => sum + item.price, 0);
  if (separately <= 0 || wholeSalePrice >= separately) return 0;
  return Math.round(((separately - wholeSalePrice) / separately) * 100);
}

/**
 * Up to `count` items to preview a sale with, in listing order. Takes one item
 * per category first, so the preview shows the range of the sale, then fills
 * up with the remaining items.
 */
export function previewItems<T extends Pick<Doc<'items'>, 'category'>>(
  items: readonly T[],
  count: number,
): T[] {
  const seen = new Set<T['category']>();
  const varied = items.filter((item) => {
    if (seen.has(item.category)) return false;
    seen.add(item.category);
    return true;
  });
  const rest = items.filter((item) => !varied.includes(item));
  return [...varied, ...rest].slice(0, count);
}

/** Milliseconds until the sale ends; 0 once it has ended. */
export function timeLeft(endsAt: number, now: number): number {
  return Math.max(0, endsAt - now);
}
