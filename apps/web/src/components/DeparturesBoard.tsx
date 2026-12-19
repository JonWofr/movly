'use client';

import { api } from '@repo/backend/convex/_generated/api';
import {
  describeTimeLeft,
  formatTimeLeft,
  urgencyOf,
  type Urgency,
} from '@repo/domain/deadline';
import { formatRupiah } from '@repo/domain/money';
import { cn } from '@repo/ui/lib/utils';
import { useQuery } from 'convex/react';
import Link from 'next/link';
import { useState } from 'react';

import { useNow } from '@/hooks/useNow';

const BOARD_SIZE = 5;

const timeColor: Record<Urgency, string> = {
  urgent: 'text-highlight',
  soon: 'text-soon-highlight',
  calm: 'text-inverse-foreground',
};

export function DeparturesBoard({ className }: { className?: string }) {
  const now = useNow();
  // Sent to the backend as "now". Only moves forward when a sale on the board
  // ends, so the subscription isn't recreated every second.
  const [since, setSince] = useState(now);
  const result = useQuery(api.garageSales.endingSoonest, {
    now: since,
    // One spare, so the board stays full while it refills after a sale ends.
    limit: BOARD_SIZE + 1,
  });

  // Keep showing the previous result while a new one loads.
  const [lastResult, setLastResult] = useState(result);
  if (result !== undefined && result !== lastResult) setLastResult(result);
  const sales = result ?? lastResult;

  const current = sales?.filter((sale) => sale.endsAt > now);
  if (sales && current && current.length < sales.length && since < now) {
    setSince(now);
  }
  const departures = current?.slice(0, BOARD_SIZE);

  return (
    <section
      aria-labelledby="departures-heading"
      className={cn(
        'flex min-w-0 flex-col gap-1 rounded-2xl bg-inverse p-4 text-inverse-foreground sm:p-6',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-inverse-border pb-3.5">
        <h2
          id="departures-heading"
          className="flex items-center gap-2.5 text-xl font-semibold tracking-[-0.01em]"
        >
          <ClockIcon />
          Departures near you
        </h2>
        <span className="shrink-0 text-[13px] text-inverse-muted-foreground">
          Across Bali
        </span>
      </div>

      {departures === undefined ? (
        <ul aria-busy="true" aria-label="Loading departures">
          {Array.from({ length: BOARD_SIZE }, (_, i) => (
            <li
              key={i}
              className="flex items-center gap-4 border-b border-inverse-border px-1 py-3.5"
            >
              <span className="h-7 w-[72px] shrink-0 animate-pulse rounded-md bg-inverse-border sm:w-[92px]" />
              <span className="flex flex-1 flex-col gap-2">
                <span className="h-4 w-3/4 animate-pulse rounded bg-inverse-border" />
                <span className="h-3 w-1/2 animate-pulse rounded bg-inverse-border" />
              </span>
            </li>
          ))}
        </ul>
      ) : departures.length === 0 ? (
        <p className="border-b border-inverse-border px-1 py-8 text-[15px] text-inverse-muted-foreground">
          No garage sales are ending soon. Check back later.
        </p>
      ) : (
        <ul>
          {departures.map((sale) => (
            <li key={sale._id}>
              <Link
                href={`/garage-sales/${sale._id}`}
                className="group grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-b border-inverse-border px-1 py-3.5 text-inverse-foreground no-underline hover:text-inverse-foreground hover:no-underline focus-visible:outline-inverse-foreground sm:flex sm:gap-4"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'row-span-2 shrink-0 font-heading text-xl font-semibold tabular-nums tracking-[-0.02em] sm:w-[92px] sm:text-2xl',
                    timeColor[urgencyOf(sale.endsAt, now)],
                  )}
                >
                  {formatTimeLeft(sale.endsAt, now)}
                </span>
                <span className="sr-only">
                  {describeTimeLeft(sale.endsAt, now)}:
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="line-clamp-2 text-[15px] font-semibold group-hover:underline sm:line-clamp-none sm:truncate">
                    {sale.title}
                  </span>
                  <span className="shrink-0 text-[13px] text-inverse-muted-foreground">
                    {sale.area} · {sale.itemCount}{' '}
                    {sale.itemCount === 1 ? 'item' : 'items'}
                  </span>
                </span>
                <span className="col-start-2 flex shrink-0 items-baseline gap-1.5 sm:flex-col sm:items-end sm:gap-0 sm:text-right">
                  <span className="text-xs text-inverse-muted-foreground">
                    Whole sale
                  </span>
                  <span className="text-sm font-semibold tabular-nums">
                    {formatRupiah(sale.wholeSalePrice)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/garage-sales"
        className="mt-2.5 inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-highlight hover:text-highlight focus-visible:outline-inverse-foreground"
      >
        See every sale ending this week
        <ArrowIcon />
      </Link>
    </section>
  );
}

function ClockIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-highlight"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
