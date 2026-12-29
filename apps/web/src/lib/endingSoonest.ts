import { preloadQuery } from 'convex/nextjs';
import type { FunctionReference } from 'convex/server';

export type EndingSoonestArgs = { now: number; limit: number };

/** A query for things whose garage sale ends soonest, e.g. sales or items. */
export type EndingSoonestQuery<T extends { endsAt: number }> =
  FunctionReference<'query', 'public', EndingSoonestArgs, T[]>;

/**
 * Fetches the first `count` results of an ending-soonest query on the server,
 * for `useEndingSoonest` to show and keep up to date on the client.
 */
export function preloadEndingSoonest<T extends { endsAt: number }>(
  query: EndingSoonestQuery<T>,
  count: number,
  now: number,
) {
  // One spare, so the list stays full while it refills after a sale ends.
  return preloadQuery(query, { now, limit: count + 1 });
}
