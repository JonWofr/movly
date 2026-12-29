'use client';

import { useQuery } from 'convex/react';
import type { FunctionReference } from 'convex/server';
import { useState } from 'react';

type EndingSoonestQuery<T extends { endsAt: number }> = FunctionReference<
  'query',
  'public',
  { now: number; limit: number },
  T[]
>;

/**
 * Subscribes to a query for things whose garage sale ends soonest and drops
 * them once their sale has ended at `now`. Returns `undefined` while loading.
 */
export function useEndingSoonest<T extends { endsAt: number }>(
  query: EndingSoonestQuery<T>,
  limit: number,
  now: number,
): T[] | undefined {
  // Sent to the backend as "now". Only moves forward when a sale on screen
  // ends, so the subscription isn't recreated every second.
  const [since, setSince] = useState(now);
  const result = useQuery(query, { now: since, limit });

  // Keep showing the previous result while a new one loads.
  const [lastResult, setLastResult] = useState(result);
  if (result !== undefined && result !== lastResult) setLastResult(result);
  const rows = result ?? lastResult;

  const current = rows?.filter((row) => row.endsAt > now);
  if (rows && current && current.length < rows.length && since < now) {
    setSince(now);
  }
  return current;
}
