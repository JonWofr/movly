'use client';

import { api } from '@repo/backend/convex/_generated/api';
import Link from 'next/link';

import { ItemCard, ItemCardSkeleton } from '@/components/ItemCard';
import { useEndingSoonest } from '@/hooks/useEndingSoonest';

const ITEM_COUNT = 10;

export function SingleItems() {
  const { rows: items, now } = useEndingSoonest(
    api.items.availableEndingSoonest,
    ITEM_COUNT,
  );

  return (
    <section
      id="items"
      aria-labelledby="items-heading"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pt-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex flex-col gap-1.5">
          <h2
            id="items-heading"
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
          >
            Single items ending soon
          </h2>
          <p className="text-base text-muted-foreground">
            Every item belongs to a garage sale. The tag shows what you&apos;ll
            need to take it home.
          </p>
        </div>
        <Link
          href="/items"
          className="inline-flex min-h-11 items-center text-base font-semibold"
        >
          Browse all items
        </Link>
      </div>

      {items === undefined ? (
        <ul
          aria-busy="true"
          aria-label="Loading items"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          {Array.from({ length: ITEM_COUNT }, (_, i) => (
            <li key={i}>
              <ItemCardSkeleton />
            </li>
          ))}
        </ul>
      ) : items.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-input bg-card p-10 text-center text-muted-foreground">
          No single items are for sale right now. Check back later.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((item) => (
            <li key={item._id} className="flex">
              <Link
                href={`/items/${item._id}`}
                className="group flex w-full rounded-xl no-underline hover:no-underline"
              >
                <ItemCard item={item} now={now} className="w-full" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
