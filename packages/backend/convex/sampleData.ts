import { internalMutation, type MutationCtx } from './_generated/server';
import { sampleSales, type SampleSale } from './model/sampleSales';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
/** Bali uses WITA (UTC+8) all year. */
const BALI_UTC_OFFSET = 8 * HOUR;

/**
 * Creates or resets all sample garage sales and their items, starting their
 * countdowns from now. Safe to run any number of times:
 * `pnpm --filter @repo/backend run sample-data`.
 */
export const refresh = internalMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    for (const sale of sampleSales) {
      await upsertSampleSale(ctx, sale, now);
    }
  },
});

/** Starts ended sample sales again. Runs on a schedule, see `crons.ts`. */
export const restartEnded = internalMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    // Documents without a sampleKey sort before every string, so this only
    // returns sample sales.
    const existing = await ctx.db
      .query('garageSales')
      .withIndex('by_sampleKey', (q) => q.gte('sampleKey', ''))
      .collect();
    for (const doc of existing) {
      if (doc.endsAt > now) continue;
      const sale = sampleSales.find((s) => s.sampleKey === doc.sampleKey);
      if (sale) await upsertSampleSale(ctx, sale, now);
    }
  },
});

async function upsertSampleSale(ctx: MutationCtx, sale: SampleSale, now: number) {
  const { sampleKey, endsInHours, moveOutDaysAfterEnd, items, ...fields } = sale;
  const endsAt = now + endsInHours * HOUR;
  const values = {
    ...fields,
    sampleKey,
    endsAt,
    moveOutDate: baliDate(endsAt + moveOutDaysAfterEnd * DAY),
  };

  const existing = await ctx.db
    .query('garageSales')
    .withIndex('by_sampleKey', (q) => q.eq('sampleKey', sampleKey))
    .unique();
  const garageSaleId = existing?._id ?? (await ctx.db.insert('garageSales', values));
  if (existing) await ctx.db.replace('garageSales', existing._id, values);

  // Match items by name so their IDs stay the same across refreshes.
  const existingItems = await ctx.db
    .query('items')
    .withIndex('by_garageSale', (q) => q.eq('garageSaleId', garageSaleId))
    .collect();
  const byName = new Map(existingItems.map((doc) => [doc.name, doc]));
  for (const item of items) {
    const doc = byName.get(item.name);
    if (doc) {
      await ctx.db.replace('items', doc._id, { ...item, garageSaleId });
      byName.delete(item.name);
    } else {
      await ctx.db.insert('items', { ...item, garageSaleId });
    }
  }
  for (const doc of byName.values()) {
    await ctx.db.delete('items', doc._id);
  }
}

/** The calendar date in Bali at the given time, as YYYY-MM-DD. */
function baliDate(timestamp: number): string {
  return new Date(timestamp + BALI_UTC_OFFSET).toISOString().slice(0, 10);
}
