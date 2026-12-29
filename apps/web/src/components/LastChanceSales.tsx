'use client';

import Link from 'next/link';

import {
  GarageSaleCard,
  GarageSaleCardSkeleton,
} from '@/components/GarageSaleCard';
import { useSalesEndingSoonest } from '@/hooks/useSalesEndingSoonest';

const SECTION_SIZE = 8;

export function LastChanceSales() {
  const { sales, now } = useSalesEndingSoonest(SECTION_SIZE);

  return (
    <section
      id="sales"
      aria-labelledby="last-chance-heading"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pt-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex max-w-3xl flex-col gap-1.5">
          <h2
            id="last-chance-heading"
            className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
          >
            Last chance — sales ending soon
          </h2>
          <p className="text-base text-muted-foreground">
            {sales !== undefined && sales.length > 0 && (
              <>
                {sales.length}{' '}
                {sales.length === 1 ? 'garage sale' : 'garage sales'} ending
                soonest first.{' '}
              </>
            )}
            These sellers have a fixed move-out date, and prices often drop in
            the final days.
          </p>
        </div>
        <Link
          href="/garage-sales"
          className="inline-flex min-h-11 items-center text-base font-semibold text-foreground hover:text-urgent"
        >
          View all garage sales
        </Link>
      </div>

      {sales === undefined ? (
        <ul
          aria-busy="true"
          aria-label="Loading garage sales"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {Array.from({ length: 4 }, (_, i) => (
            <li key={i}>
              <GarageSaleCardSkeleton />
            </li>
          ))}
        </ul>
      ) : sales.length === 0 ? (
        <p className="rounded-xl border border-dashed border-input bg-card p-10 text-center text-muted-foreground">
          No garage sales are ending soon. Check back later.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sales.map((sale) => (
            <li key={sale._id} className="flex">
              <Link
                href={`/garage-sales/${sale._id}`}
                className="group flex w-full rounded-xl no-underline hover:no-underline"
              >
                <GarageSaleCard sale={sale} now={now} className="w-full" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
