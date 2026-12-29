'use client';

import { api } from '@repo/backend/convex/_generated/api';

import { useEndingSoonest } from '@/hooks/useEndingSoonest';

/**
 * The `count` garage sales that end soonest, kept up to date as sales end,
 * together with the current time. `sales` is undefined while loading.
 */
export function useSalesEndingSoonest(count: number) {
  const { rows, now } = useEndingSoonest(api.garageSales.endingSoonest, count);
  return { sales: rows, now };
}
