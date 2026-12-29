import { baliPlaces } from '@repo/domain/baliPlaces';
import { emptyItemSearch, type TransportFilter } from '@repo/domain/itemSearch';
import {
  emptyGarageSaleSearch,
  type SaleEnds,
  type SearchNear,
  type SearchRadiusKm,
} from '@repo/domain/saleSearch';

/** What the "Near" field can hold: a known place or the visitor's position. */
export interface NearOption {
  id: string;
  name: string;
  near: SearchNear;
}

export const placeOptions: NearOption[] = baliPlaces.map((place) => ({
  id: place.id,
  name: place.name,
  near: { kind: 'place', placeId: place.id },
}));

/**
 * The values of both tabs of the search box. They live in one form, so the
 * place and radius stay the same when switching tabs. Selects use strings;
 * empty means any.
 */
export interface SearchFormValues {
  // Shared by both tabs.
  near: NearOption | null;
  radiusKm: SearchRadiusKm;

  // Garage sales.
  needs: string[];
  /** Typed into "Everything you need" but not added yet. */
  needDraft: string;
  placeType: string;
  saleEnds: SaleEnds;
  budget: string;

  // Single items.
  itemQuery: string;
  category: string;
  condition: string;
  maxPrice: string;
  transport: TransportFilter;
  itemEnds: SaleEnds;
}

export const searchFormDefaults: SearchFormValues = {
  near: null,
  radiusKm: emptyGarageSaleSearch.radiusKm,
  needs: [],
  needDraft: '',
  placeType: '',
  saleEnds: emptyGarageSaleSearch.ends,
  budget: '',
  itemQuery: '',
  category: '',
  condition: '',
  maxPrice: '',
  transport: emptyItemSearch.transport,
  itemEnds: emptyItemSearch.ends,
};

export const filterLabelClassName =
  'text-xs font-semibold text-muted-foreground';
export const fieldLabelClassName =
  'text-sm font-semibold text-muted-foreground';
export const selectClassName =
  '[&_select]:h-10 [&_select]:bg-card [&_select]:font-medium';
