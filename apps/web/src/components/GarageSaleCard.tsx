'use client';

import type { api } from '@repo/backend/convex/_generated/api';
import type { Doc } from '@repo/backend/convex/_generated/dataModel';
import {
  describeTimeLeft,
  formatTimeLeftShort,
  urgencyOf,
  type Urgency,
} from '@repo/domain/deadline';
import { formatCalendarDate, moveTypeLabels } from '@repo/domain/garageSale';
import { placeTypeLabels } from '@repo/domain/placeTypes';
import { formatRupiah } from '@repo/domain/money';
import { cn } from '@repo/ui/lib/utils';
import type { FunctionReturnType } from 'convex/server';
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

/** A garage sale as returned by the ending-soonest query. */
export type GarageSaleSummary = FunctionReturnType<
  typeof api.garageSales.endingSoonest
>[number];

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

/**
 * A garage sale as a card. It isn't a link itself, so it can be used inside
 * other interactive elements too. To make the whole card clickable, wrap it
 * in a link with the `group` class: the card then highlights on hover.
 */
export function GarageSaleCard({
  sale,
  now,
  className,
}: {
  sale: GarageSaleSummary;
  /** The current time, to show how long the sale has left. */
  now: number;
  className?: string;
}) {
  const soldShare = sale.itemCount
    ? Math.round((sale.soldCount / sale.itemCount) * 100)
    : 0;

  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden rounded-xl border border-border bg-card text-foreground group-hover:border-input',
        className,
      )}
    >
      <div className="relative grid h-40 grid-cols-2 gap-1">
        {sale.previewItems.map((item) => {
          const Icon = itemIcon[item.itemType];
          return (
            <div
              key={item._id}
              aria-hidden="true"
              className={cn(
                'flex items-center justify-center',
                categoryTint[item.category],
              )}
            >
              <Icon className="size-10 text-muted-foreground" />
            </div>
          );
        })}
        <div
          className={cn(
            'absolute left-3 top-3 rounded-full px-2.5 py-1 text-sm font-bold tabular-nums',
            badgeColor[urgencyOf(sale.endsAt, now)],
          )}
        >
          <span aria-hidden="true">
            Ends in {formatTimeLeftShort(sale.endsAt, now)}
          </span>
          <span className="sr-only">{describeTimeLeft(sale.endsAt, now)}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-4.5 pb-4.5 pt-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {moveTypeLabels[sale.moveType]}
        </div>
        <h3 className="font-sans text-lg font-semibold leading-snug group-hover:underline">
          {sale.title}
        </h3>
        <div className="text-sm text-muted-foreground">
          {sale.area} · {placeTypeLabels[sale.placeType]} · {sale.placeSize}
        </div>
        <div className="mt-0.5 flex flex-col gap-1.5">
          <div className="flex flex-wrap justify-between gap-x-3 text-sm text-muted-foreground">
            <div>
              {sale.soldCount} of {sale.itemCount} items sold
            </div>
            <div>
              Move-out{' '}
              <time dateTime={sale.moveOutDate}>
                {formatCalendarDate(sale.moveOutDate)}
              </time>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="h-1.5 overflow-hidden rounded-full bg-accent"
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${soldShare}%` }}
            />
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-accent pt-3">
          <div>
            <div className="text-xs text-muted-foreground">Take everything</div>
            <div className="text-lg font-bold tabular-nums">
              {formatRupiah(sale.wholeSalePrice)}
            </div>
          </div>
          {sale.savingsPercent > 0 && (
            <div className="rounded-full bg-calm px-2.5 py-1 text-sm font-semibold text-calm-foreground">
              Save {sale.savingsPercent}%
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Placeholder with the shape of a card while sales load. */
export function GarageSaleCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="h-40 animate-pulse bg-muted" />
      <div className="flex flex-col gap-3 p-4">
        <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-10 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
