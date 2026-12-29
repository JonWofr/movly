'use client';

import { useQuery } from 'convex/react';
import type { FunctionReference } from 'convex/server';
import { useState } from 'react';

import { useNow } from '@/hooks/useNow';

type EndingSoonestQuery<T extends { endsAt: number }> = FunctionReference<
  'query',
  'public',
  { now: number; limit: number },
  T[]
>;

/**
 * The first `count` results of a query for things whose garage sale ends
 * soonest, kept up to date as sales end, together with the current time.
 * `rows` is undefined while loading.
 */
export function useEndingSoonest<T extends { endsAt: number }>(
  query: EndingSoonestQuery<T>,
  count: number,
) {
  const now = useNow();
  // Sent to the backend as "now". Only moves forward when a sale on screen
  // ends, so the subscription isn't recreated every second.
  const [since, setSince] = useState(now);
  const result = useQuery(query, {
    now: since,
    // One spare, so the list stays full while it refills after a sale ends.
    limit: count + 1,
  });

  // Keep showing the previous result while a new one loads.
  const [lastResult, setLastResult] = useState(result);
  if (result !== undefined && result !== lastResult) setLastResult(result);
  const rows = result ?? lastResult;

  const current = rows?.filter((row) => row.endsAt > now);
  // Refetch once a sale on screen ends. Only check the result for the current
  // `since`: while the refetch loads, `rows` is still the old result that
  // contains the ended sale, and moving `since` again every second would
  // restart the query before it could finish.
  if (result && current && current.length < result.length) {
    setSince(now);
  }

  return { rows: current?.slice(0, count), now };
}
