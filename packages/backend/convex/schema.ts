import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  garageSales: defineTable({
    title: v.string(),
    /** Where in Bali the sale is, e.g. "Jimbaran". */
    area: v.string(),
    /** When the sale ends (the seller's move-out), in ms since the epoch. */
    endsAt: v.number(),
    /** Price for everything in the sale, in whole Rupiah. */
    wholeSalePrice: v.number(),
    /** Set on generated sample sales only; identifies them for refreshes. */
    sampleKey: v.optional(v.string()),
  })
    .index('by_endsAt', ['endsAt'])
    .index('by_sampleKey', ['sampleKey']),

  items: defineTable({
    garageSaleId: v.id('garageSales'),
    name: v.string(),
    /** Price in whole Rupiah. */
    price: v.number(),
  }).index('by_garageSale', ['garageSaleId']),
});
