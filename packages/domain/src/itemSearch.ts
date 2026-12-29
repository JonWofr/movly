/**
 * The single item search: its filters, how they're labelled and how a search
 * is written to a link. Shared by every app, so web and mobile offer the same
 * filters and write the same links. Place, radius and "sale ends" work as in
 * the garage sale search.
 */

import type { Doc } from '@repo/backend/convex/_generated/dataModel';

import { formatRupiah } from './money';
import {
  defaultSaleEnds,
  defaultSearchRadiusKm,
  searchAreaToParams,
  type QueryParams,
  type SaleEnds,
  type SearchNear,
  type SearchRadiusKm,
} from './saleSearch';

type Item = Doc<'items'>;

/** Each option also matches the conditions above it. */
export const conditionFilters = ['new_or_like_new', 'good_or_better'] as const;
export type ConditionFilter = (typeof conditionFilters)[number];

export const conditionFilterLabels: Record<ConditionFilter, string> = {
  new_or_like_new: 'New or like new',
  good_or_better: 'Good or better',
};

/** Highest prices to filter by, in whole Rupiah. */
export const maxPrices = [500_000, 1_000_000, 2_500_000, 5_000_000] as const;
export type MaxPrice = (typeof maxPrices)[number];

export function maxPriceLabel(price: MaxPrice): string {
  return formatRupiah(price);
}

/** The vehicle the visitor can pick items up with; "any" doesn't filter. */
export const transportFilters = [
  'any',
  'scooter',
  'car',
  'pickup_truck',
] as const satisfies readonly ('any' | Item['transport'])[];
export type TransportFilter = (typeof transportFilters)[number];
export const defaultTransportFilter: TransportFilter = 'any';

export const transportFilterLabels: Record<TransportFilter, string> = {
  any: 'Any',
  scooter: 'Scooter',
  car: 'Car',
  pickup_truck: 'Pickup truck',
};

export interface ItemSearch {
  /** What the visitor is looking for, e.g. "desk". Empty means anything. */
  query: string;
  /** Empty means all of Bali. */
  near?: SearchNear;
  /** Only applies when `near` is set. */
  radiusKm: SearchRadiusKm;
  category?: Item['category'];
  condition?: ConditionFilter;
  maxPrice?: MaxPrice;
  transport: TransportFilter;
  ends: SaleEnds;
}

export const emptyItemSearch: ItemSearch = {
  query: '',
  radiusKm: defaultSearchRadiusKm,
  transport: defaultTransportFilter,
  ends: defaultSaleEnds,
};

/**
 * Writes a search as query parameters for a link. Filters left at their
 * default are omitted, so an empty search has no parameters.
 */
export function itemSearchToParams(search: ItemSearch): QueryParams {
  const params: QueryParams = [];
  const query = search.query.trim();
  if (query) params.push(['q', query]);
  params.push(...searchAreaToParams(search.near, search.radiusKm));
  if (search.category) params.push(['category', search.category]);
  if (search.condition) params.push(['condition', search.condition]);
  if (search.maxPrice) params.push(['maxPrice', String(search.maxPrice)]);
  if (search.transport !== defaultTransportFilter) {
    params.push(['transport', search.transport]);
  }
  if (search.ends !== defaultSaleEnds) params.push(['ends', search.ends]);
  return params;
}
