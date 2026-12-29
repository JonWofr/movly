'use client';

import {
  describeTimeLeft,
  formatTimeLeft,
  urgencyOf,
  type Urgency,
} from '@repo/domain/deadline';
import { formatRupiah } from '@repo/domain/money';
import { cn } from '@repo/ui/lib/utils';
import { ArrowRight, Clock } from 'lucide-react';
import Link from 'next/link';

import { useSalesEndingSoonest } from '@/hooks/useSalesEndingSoonest';

const BOARD_SIZE = 5;

const timeColor: Record<Urgency, string> = {
  urgent: 'text-highlight',
  soon: 'text-soon-highlight',
  calm: 'text-inverse-foreground',
};

export function DeparturesBoard({ className }: { className?: string }) {
  const { sales: departures, now } = useSalesEndingSoonest(BOARD_SIZE);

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
          <Clock aria-hidden="true" className="size-5 text-highlight" />
          Departures near you
        </h2>
        <div className="shrink-0 text-[13px] text-inverse-muted-foreground">
          Across Bali
        </div>
      </div>

      {departures === undefined ? (
        <ul aria-busy="true" aria-label="Loading departures">
          {Array.from({ length: BOARD_SIZE }, (_, i) => (
            <li
              key={i}
              className="flex items-center gap-4 border-b border-inverse-border px-1 py-3.5"
            >
              <div className="h-7 w-[72px] shrink-0 animate-pulse rounded-md bg-inverse-border sm:w-[92px]" />
              <div className="flex flex-1 flex-col gap-2">
                <div className="h-4 w-3/4 animate-pulse rounded bg-inverse-border" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-inverse-border" />
              </div>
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
                <div
                  aria-hidden="true"
                  className={cn(
                    'row-span-2 shrink-0 font-heading text-xl font-semibold tabular-nums tracking-[-0.02em] sm:w-[92px] sm:text-2xl',
                    timeColor[urgencyOf(sale.endsAt, now)],
                  )}
                >
                  {formatTimeLeft(sale.endsAt, now)}
                </div>
                <div className="sr-only">
                  {describeTimeLeft(sale.endsAt, now)}:
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="font-sans line-clamp-2 text-[15px] font-semibold group-hover:underline sm:line-clamp-none sm:truncate">
                    {sale.title}
                  </h3>
                  <div className="shrink-0 text-[13px] text-inverse-muted-foreground">
                    {sale.area} · {sale.itemCount}{' '}
                    {sale.itemCount === 1 ? 'item' : 'items'}
                  </div>
                </div>
                <div className="col-start-2 flex shrink-0 items-baseline gap-1.5 sm:flex-col sm:items-end sm:gap-0 sm:text-right">
                  <div className="text-xs text-inverse-muted-foreground">
                    Whole sale
                  </div>
                  <div className="text-sm font-semibold tabular-nums">
                    {formatRupiah(sale.wholeSalePrice)}
                  </div>
                </div>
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
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  );
}
