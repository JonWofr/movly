/**
 * The garage sale search: its filters, how they're labelled and how a search
 * is written to a link. Shared by every app, so web and mobile offer the same
 * filters and write the same links.
 */

import { placeTypes } from '@repo/backend/convex/model/garageSales';

import { formatRupiah } from './money';
import type { PlaceType } from './placeTypes';

export const searchRadiiKm = [2, 5, 10, 20, 50] as const;
export type SearchRadiusKm = (typeof searchRadiiKm)[number];
export const defaultSearchRadiusKm: SearchRadiusKm = 10;

export const saleEndsOptions = [
  'soonest',
  'within_3_days',
  'this_week',
  'any_time',
] as const;
export type SaleEnds = (typeof saleEndsOptions)[number];
export const defaultSaleEnds: SaleEnds = 'soonest';

export const saleEndsLabels: Record<SaleEnds, string> = {
  soonest: 'Soonest first',
  within_3_days: 'Within 3 days',
  this_week: 'This week',
  any_time: 'Any time',
};

/** Budgets for the whole list, in whole Rupiah. */
export const listBudgets = [2_500_000, 5_000_000, 10_000_000] as const;
export type ListBudget = (typeof listBudgets)[number];

export function listBudgetLabel(budget: ListBudget): string {
  return `Up to ${formatRupiah(budget)}`;
}

/** Where to search around: a known place or the visitor's own position. */
export type SearchNear =
  | { kind: 'place'; placeId: string }
  | { kind: 'position'; lat: number; lng: number };

export interface GarageSaleSearch {
  /** Things the visitor needs, e.g. "Desk". */
  needs: string[];
  /** Empty means all of Bali. */
  near?: SearchNear;
  /** Only applies when `near` is set. */
  radiusKm: SearchRadiusKm;
  placeType?: PlaceType;
  ends: SaleEnds;
  budget?: ListBudget;
}

export const emptyGarageSaleSearch: GarageSaleSearch = {
  needs: [],
  radiusKm: defaultSearchRadiusKm,
  ends: defaultSaleEnds,
};

/** Things people often need when moving in, suggested while typing. */
export const commonNeeds = [
  'Air conditioner',
  'Bed',
  'Bookshelf',
  'Chair',
  'Desk',
  'Dining table',
  'Fan',
  'Fridge',
  'Kitchenware',
  'Lamp',
  'Mattress',
  'Microwave',
  'Monitor',
  'Office chair',
  'Rice cooker',
  'Scooter helmet',
  'Sofa',
  'Surfboard',
  'TV',
  'Wardrobe',
  'Washing machine',
  'Water dispenser',
  'Yoga mat',
] as const;

/**
 * Adds `need` to `needs` unless it's blank or already there (ignoring case).
 */
export function addNeed(needs: readonly string[], need: string): string[] {
  const trimmed = need.trim();
  const lower = trimmed.toLowerCase();
  if (!trimmed || needs.some((n) => n.toLowerCase() === lower)) {
    return [...needs];
  }
  return [...needs, trimmed];
}

/** Coordinates in links are rounded to about 100 m. */
function roundCoordinate(value: number): string {
  return value.toFixed(3);
}

/** Query parameters as name–value pairs, e.g. for `new URLSearchParams()`. */
export type QueryParams = [name: string, value: string][];

/**
 * Writes where to search as query parameters. The radius is only written
 * with a place, so all of Bali has no parameters. Used by every search.
 */
export function searchAreaToParams(
  near: SearchNear | undefined,
  radiusKm: SearchRadiusKm,
): QueryParams {
  if (!near) return [];
  return [
    [
      'near',
      near.kind === 'place'
        ? near.placeId
        : `${roundCoordinate(near.lat)},${roundCoordinate(near.lng)}`,
    ],
    ['radius', String(radiusKm)],
  ];
}

/**
 * Writes a search as query parameters for a link. Filters left at their
 * default are omitted, so an empty search has no parameters.
 */
export function garageSaleSearchToParams(
  search: GarageSaleSearch,
): QueryParams {
  const params: QueryParams = search.needs.map((need) => ['need', need]);
  params.push(...searchAreaToParams(search.near, search.radiusKm));
  if (search.placeType) params.push(['placeType', search.placeType]);
  if (search.ends !== defaultSaleEnds) params.push(['ends', search.ends]);
  if (search.budget) params.push(['budget', String(search.budget)]);
  return params;
}
