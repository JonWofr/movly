import { defineSchema, defineTable } from 'convex/server';

import { garageSaleFields, itemFields } from './model/garageSales';

export default defineSchema({
  garageSales: defineTable(garageSaleFields)
    .index('by_endsAt', ['endsAt'])
    .index('by_sampleKey', ['sampleKey']),
  items: defineTable(itemFields).index('by_garageSale', ['garageSaleId']),
});
