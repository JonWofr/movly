'use client';

import type { api } from '@repo/backend/convex/_generated/api';
import {
  describeTimeLeft,
  formatTimeLeftShort,
  urgencyOf,
} from '@repo/domain/deadline';
import { conditionLabels, transportLabels } from '@repo/domain/item';
import { formatRupiah } from '@repo/domain/money';
import { cn } from '@repo/ui/lib/utils';
import type { FunctionReturnType } from 'convex/server';

import {
  badgeColor,
  categoryTint,
  itemIcon,
  transportIcon,
} from '@/components/itemPicture';

/** An item as returned by the available-ending-soonest query. */
export type ItemSummary = FunctionReturnType<
  typeof api.items.availableEndingSoonest
>[number];

/**
 * An item for sale as a card. It isn't a link itself, so it can be used inside
 * other interactive elements too. To make the whole card clickable, wrap it
 * in a link with the `group` class: the card then highlights on hover.
 */
export function ItemCard({
  item,
  now,
  className,
}: {
  item: ItemSummary;
  /** The current time, to show how long the item's garage sale has left. */
  now: number;
  className?: string;
}) {
  const Icon = itemIcon[item.itemType];
  const TransportIcon = transportIcon[item.transport];

  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden rounded-xl border border-border bg-card text-foreground group-hover:border-input',
        className,
      )}
    >
      <div
        className={cn(
          'relative flex h-36 items-center justify-center',
          categoryTint[item.category],
        )}
      >
        <Icon aria-hidden="true" className="size-14 text-muted-foreground" />
        <span
          aria-hidden="true"
          className={cn(
            'absolute left-3 top-3 inline-flex items-center rounded-full px-2.5 py-1 text-sm font-bold tabular-nums',
            badgeColor[urgencyOf(item.endsAt, now)],
          )}
        >
          {formatTimeLeftShort(item.endsAt, now)}
        </span>
        <span className="sr-only">{describeTimeLeft(item.endsAt, now)}:</span>
      </div>
      <div className="flex flex-col gap-1 px-4 pb-4 pt-3.5">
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
          <TransportIcon aria-hidden="true" className="size-3.5" />
          {transportLabels[item.transport]}
        </span>
      </div>
    </div>
  );
}

export function ItemCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="h-36 animate-pulse bg-muted" />
      <div className="flex flex-col gap-2 px-4 pb-4 pt-3.5">
        <div className="h-5 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
