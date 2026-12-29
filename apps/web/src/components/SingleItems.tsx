'use client';

import { api } from '@repo/backend/convex/_generated/api';
import type { Doc } from '@repo/backend/convex/_generated/dataModel';
import {
  describeTimeLeft,
  formatTimeLeftShort,
  urgencyOf,
  type Urgency,
} from '@repo/domain/deadline';
import { conditionLabels, transportLabels } from '@repo/domain/item';
import { formatRupiah } from '@repo/domain/money';
import { cn } from '@repo/ui/lib/utils';
import {
  Armchair,
  Bed,
  Blender,
  CookingPot,
  Fan,
  Lamp,
  LampDesk,
  Monitor,
  Package,
  PersonStanding,
  Refrigerator,
  Router,
  Sofa,
  Sprout,
  Truck,
  Tv,
  Utensils,
  WashingMachine,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';

import { useEndingSoonest } from '@/hooks/useEndingSoonest';
import { useNow } from '@/hooks/useNow';

const ITEM_COUNT = 10;

type Item = Doc<'items'>;

/** Stands in for the item's photo until sellers can upload photos. */
const itemIcons: Record<Item['itemType'], LucideIcon> = {
  desk: LampDesk,
  chair: Armchair,
  monitor: Monitor,
  sofa: Sofa,
  table: Utensils,
  bed: Bed,
  shelf: Package,
  lamp: Lamp,
  plant: Sprout,
  fan: Fan,
  fridge: Refrigerator,
  washer: WashingMachine,
  tv: Tv,
  router: Router,
  blender: Blender,
  cookware: CookingPot,
  surfboard: Waves,
  yoga_mat: PersonStanding,
  other: Package,
};

const categoryTints: Record<Item['category'], string> = {
  furniture: 'bg-category-furniture',
  electronics: 'bg-category-electronics',
  home_appliances: 'bg-category-appliances',
  kitchen: 'bg-category-kitchen',
  household: 'bg-category-household',
  sports: 'bg-category-sports',
  other: 'bg-muted',
};

const badgeColors: Record<Urgency, string> = {
  urgent: 'bg-urgent text-urgent-foreground',
  soon: 'bg-soon text-soon-foreground',
  calm: 'bg-calm text-calm-foreground',
};

export function SingleItems() {
  const now = useNow();
  const items = useEndingSoonest(
    api.items.availableEndingSoonest,
    ITEM_COUNT,
    now,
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
            <li
              key={i}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
            >
              <span className="h-36 animate-pulse bg-muted" />
              <span className="flex flex-col gap-2 px-4 pb-4 pt-3.5">
                <span className="h-5 w-1/2 animate-pulse rounded bg-muted" />
                <span className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                <span className="h-3 w-2/3 animate-pulse rounded bg-muted" />
              </span>
            </li>
          ))}
        </ul>
      ) : items.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-input bg-card p-10 text-center text-muted-foreground">
          No single items are for sale right now. Check back later.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((item) => {
            const Icon = itemIcons[item.itemType];
            return (
              <li key={item._id} className="flex">
                <Link
                  href={`/items/${item._id}`}
                  className="group flex flex-1 flex-col overflow-hidden rounded-xl border border-border bg-card text-foreground no-underline hover:text-foreground hover:no-underline"
                >
                  <span
                    className={cn(
                      'relative flex h-36 items-center justify-center',
                      categoryTints[item.category],
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-14 text-muted-foreground"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute left-3 top-3 inline-flex items-center rounded-full px-2.5 py-1 text-sm font-bold tabular-nums',
                        badgeColors[urgencyOf(item.endsAt, now)],
                      )}
                    >
                      {formatTimeLeftShort(item.endsAt, now)}
                    </span>
                    <span className="sr-only">
                      {describeTimeLeft(item.endsAt, now)}:
                    </span>
                  </span>
                  <span className="flex flex-col gap-1 px-4 pb-4 pt-3.5">
                    <span className="text-lg font-bold tabular-nums">
                      {formatRupiah(item.price)}
                    </span>
                    <span className="text-base font-medium leading-snug group-hover:underline">
                      {item.name}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {conditionLabels[item.condition]} · {item.area}
                    </span>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 self-start rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                      <Truck aria-hidden="true" className="size-3.5" />
                      {transportLabels[item.transport]}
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
