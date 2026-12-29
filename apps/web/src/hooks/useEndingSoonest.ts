'use client';

import { useQuery, type Preloaded } from 'convex/react';
import { makeFunctionReference } from 'convex/server';
import { jsonToConvex } from 'convex/values';
import { useMemo, useState } from 'react';

import { useNow } from '@/hooks/useNow';
import type {
  EndingSoonestArgs,
  EndingSoonestQuery,
} from '@/lib/endingSoonest';

/**
 * The results of an ending-soonest query preloaded with
 * `preloadEndingSoonest`, kept up to date as sales end, together with the
 * current time. Starts with the server's results and time, so the first
 * render matches the server-rendered HTML.
 */
export function useEndingSoonest<T extends { endsAt: number }>(
  preloaded: Preloaded<EndingSoonestQuery<T>>,
) {
  const query = useMemo(
    () =>
      makeFunctionReference<'query', EndingSoonestArgs, T[]>(preloaded._name),
    [preloaded._name],
  );
  const args = useMemo(
    () => jsonToConvex(preloaded._argsJSON) as EndingSoonestArgs,
    [preloaded._argsJSON],
  );
  const preloadedResult = useMemo(
    () => jsonToConvex(preloaded._valueJSON) as T[],
    [preloaded._valueJSON],
  );
  // The preloaded query fetches one spare result.
  const count = args.limit - 1;

  const now = useNow(args.now);
  // Sent to the backend as "now". Only moves forward when a sale on screen
  // ends, so the subscription isn't recreated every second.
  const [since, setSince] = useState(args.now);
  const result = useQuery(query, { now: since, limit: args.limit });

  // Keep showing the previous result while a new one loads.
  const [lastResult, setLastResult] = useState(preloadedResult);
  if (result !== undefined && result !== lastResult) setLastResult(result);
  const rows = result ?? lastResult;

  const current = rows.filter((row) => row.endsAt > now);
  // Refetch once a sale on screen ends. Only check the result for the current
  // `since`: while the refetch loads, `rows` is still the old result that
  // contains the ended sale, and moving `since` again every second would
  // restart the query before it could finish.
  if (result && current.length < result.length) {
    setSince(now);
  }

  return { rows: current.slice(0, count), now };
}
