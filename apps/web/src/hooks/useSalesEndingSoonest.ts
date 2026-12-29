'use client';

import { api } from '@repo/backend/convex/_generated/api';
import { useQuery } from 'convex/react';
import { useState } from 'react';

import { useNow } from '@/hooks/useNow';

/**
 * The `count` garage sales that end soonest, kept up to date as sales end,
 * together with the current time. `sales` is undefined while loading.
 */
export function useSalesEndingSoonest(count: number) {
  const now = useNow();
  // Sent to the backend as "now". Only moves forward when a sale on screen
  // ends, so the subscription isn't recreated every second.
  const [since, setSince] = useState(now);
  const result = useQuery(api.garageSales.endingSoonest, {
    now: since,
    // One spare, so the list stays full while it refills after a sale ends.
    limit: count + 1,
  });

  // Keep showing the previous result while a new one loads.
  const [lastResult, setLastResult] = useState(result);
  if (result !== undefined && result !== lastResult) setLastResult(result);
  const sales = result ?? lastResult;

  const current = sales?.filter((sale) => sale.endsAt > now);
  // Refetch once a sale on screen ends. Only check the result for the current
  // `since`: while the refetch loads, `sales` is still the old result that
  // contains the ended sale, and moving `since` again every second would
  // restart the query before it could finish.
  if (result && current && current.length < result.length) {
    setSince(now);
  }

  return { sales: current?.slice(0, count), now };
}
