import { v } from 'convex/values';

import { query } from './_generated/server';
import { itemCount } from './model/garageSales';

const MAX_LIMIT = 20;

/**
 * Garage sales that haven't ended at `now`, ending soonest first.
 *
 * `now` comes from the client so the query result stays cacheable; clients
 * pass a new value when a sale on screen ends.
 */
export const endingSoonest = query({
  args: { now: v.number(), limit: v.number() },
  handler: async (ctx, { now, limit }) => {
    const take = Math.max(1, Math.min(Math.floor(limit), MAX_LIMIT));
    const sales = await ctx.db
      .query('garageSales')
      .withIndex('by_endsAt', (q) => q.gt('endsAt', now))
      .order('asc')
      .take(take);

    return Promise.all(
      sales.map(async (sale) => {
        const items = await ctx.db
          .query('items')
          .withIndex('by_garageSale', (q) => q.eq('garageSaleId', sale._id))
          .collect();
        return {
          _id: sale._id,
          title: sale.title,
          area: sale.area,
          endsAt: sale.endsAt,
          wholeSalePrice: sale.wholeSalePrice,
          itemCount: itemCount(items),
        };
      }),
    );
  },
});
