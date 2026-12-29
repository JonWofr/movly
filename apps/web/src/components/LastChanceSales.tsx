'use client';

import type { Doc } from '@repo/backend/convex/_generated/dataModel';
import {
  describeTimeLeft,
  formatTimeLeftShort,
  urgencyOf,
  type Urgency,
} from '@repo/domain/deadline';
import {
  formatCalendarDate,
  moveTypeLabels,
  placeTypeLabels,
} from '@repo/domain/garageSale';
import { formatRupiah } from '@repo/domain/money';
import { cn } from '@repo/ui/lib/utils';
import {
  Armchair,
  Bed,
  Blender,
  CookingPot,
  Dumbbell,
  Fan,
  LampDesk,
  LampFloor,
  Monitor,
  Package,
  PlantPot,
  Refrigerator,
  Router,
  ShelvingUnit,
  Sofa,
  Tv,
  Utensils,
  WashingMachine,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';

import { useSalesEndingSoonest } from '@/hooks/useSalesEndingSoonest';

const SECTION_SIZE = 8;

const badgeColor: Record<Urgency, string> = {
  urgent: 'bg-urgent text-urgent-foreground',
  soon: 'bg-soon text-soon-foreground',
  calm: 'bg-calm text-calm-foreground',
};

/** Placeholder pictures until items have photos. */
const itemIcon: Record<Doc<'items'>['itemType'], LucideIcon> = {
  desk: LampDesk,
  chair: Armchair,
  monitor: Monitor,
  sofa: Sofa,
  table: Utensils,
  bed: Bed,
  shelf: ShelvingUnit,
  lamp: LampFloor,
  plant: PlantPot,
  fan: Fan,
  fridge: Refrigerator,
  washer: WashingMachine,
  tv: Tv,
  router: Router,
  blender: Blender,
  cookware: CookingPot,
  surfboard: Waves,
  yoga_mat: Dumbbell,
  other: Package,
};

const categoryTint: Record<Doc<'items'>['category'], string> = {
  furniture: 'bg-category-furniture',
  electronics: 'bg-category-electronics',
  home_appliances: 'bg-category-appliances',
  kitchen: 'bg-category-kitchen',
  household: 'bg-category-household',
  sports: 'bg-category-sports',
  other: 'bg-muted',
};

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
            <li
              key={i}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
            >
              <span className="h-40 animate-pulse bg-muted" />
              <span className="flex flex-col gap-3 p-4">
                <span className="h-3 w-1/3 animate-pulse rounded bg-muted" />
                <span className="h-5 w-3/4 animate-pulse rounded bg-muted" />
                <span className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                <span className="h-10 animate-pulse rounded bg-muted" />
              </span>
            </li>
          ))}
        </ul>
      ) : sales.length === 0 ? (
        <p className="rounded-xl border border-dashed border-input bg-card p-10 text-center text-muted-foreground">
          No garage sales are ending soon. Check back later.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sales.map((sale) => {
            const soldShare = sale.itemCount
              ? Math.round((sale.soldCount / sale.itemCount) * 100)
              : 0;
            return (
              <li key={sale._id} className="flex">
                <Link
                  href={`/garage-sales/${sale._id}`}
                  className="group flex w-full flex-col overflow-hidden rounded-xl border border-border bg-card text-foreground no-underline hover:border-input hover:text-foreground hover:no-underline"
                >
                  <span className="relative grid h-40 grid-cols-2 gap-1">
                    {sale.previewItems.map((item) => {
                      const Icon = itemIcon[item.itemType];
                      return (
                        <span
                          key={item._id}
                          aria-hidden="true"
                          className={cn(
                            'flex items-center justify-center',
                            categoryTint[item.category],
                          )}
                        >
                          <Icon className="size-10 text-muted-foreground" />
                        </span>
                      );
                    })}
                    <span
                      className={cn(
                        'absolute left-3 top-3 inline-flex items-center rounded-full px-2.5 py-1 text-sm font-bold tabular-nums',
                        badgeColor[urgencyOf(sale.endsAt, now)],
                      )}
                    >
                      <span aria-hidden="true">
                        Ends in {formatTimeLeftShort(sale.endsAt, now)}
                      </span>
                      <span className="sr-only">
                        {describeTimeLeft(sale.endsAt, now)}
                      </span>
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col gap-2.5 px-4.5 pb-4.5 pt-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {moveTypeLabels[sale.moveType]}
                    </span>
                    <span className="text-lg font-semibold leading-snug group-hover:underline">
                      {sale.title}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {sale.area} · {placeTypeLabels[sale.placeType]} ·{' '}
                      {sale.placeSize}
                    </span>
                    <span className="mt-0.5 flex flex-col gap-1.5">
                      <span className="flex flex-wrap justify-between gap-x-3 text-sm text-muted-foreground">
                        <span>
                          {sale.soldCount} of {sale.itemCount} items sold
                        </span>
                        <span>
                          Move-out {formatCalendarDate(sale.moveOutDate)}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 overflow-hidden rounded-full bg-accent"
                      >
                        <span
                          className="block h-full rounded-full bg-primary"
                          style={{ width: `${soldShare}%` }}
                        />
                      </span>
                    </span>
                    <span className="mt-auto flex items-center justify-between gap-2 border-t border-accent pt-3">
                      <span className="flex flex-col">
                        <span className="text-xs text-muted-foreground">
                          Take everything
                        </span>
                        <span className="text-lg font-bold tabular-nums">
                          {formatRupiah(sale.wholeSalePrice)}
                        </span>
                      </span>
                      {sale.savingsPercent > 0 && (
                        <span className="rounded-full bg-calm px-2.5 py-1 text-sm font-semibold text-calm-foreground">
                          Save {sale.savingsPercent}%
                        </span>
                      )}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
