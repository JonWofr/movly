import { v } from 'convex/values';

import { query } from './_generated/server';

const MAX_LIMIT = 20;

/**
 * Available items from garage sales that haven't ended at `now`, those whose
 * sale ends soonest first. Reserved and sold items are left out.
 *
 * `now` comes from the client so the query result stays cacheable; clients
 * pass a new value when a sale on screen ends.
 */
export const availableEndingSoonest = query({
  args: { now: v.number(), limit: v.number() },
  handler: async (ctx, { now, limit }) => {
    const take = Math.max(1, Math.min(Math.floor(limit), MAX_LIMIT));
    const sales = ctx.db
      .query('garageSales')
      .withIndex('by_endsAt', (q) => q.gt('endsAt', now))
      .order('asc');

    const result = [];
    for await (const sale of sales) {
      const items = await ctx.db
        .query('items')
        .withIndex('by_garageSale_and_status', (q) =>
          q.eq('garageSaleId', sale._id).eq('status', 'available'),
        )
        .take(take - result.length);
      for (const item of items) {
        result.push({
          _id: item._id,
          name: item.name,
          price: item.price,
          category: item.category,
          condition: item.condition,
          transport: item.transport,
          itemType: item.itemType,
          area: sale.area,
          endsAt: sale.endsAt,
        });
      }
      if (result.length >= take) break;
    }
    return result;
  },
});
