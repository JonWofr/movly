/**
 * Realistic sample garage sales across Bali, so the app has something to
 * show until real sellers create sales. A cron keeps them current: missing
 * sales are created and ended ones start over with a new deadline.
 *
 * Run by hand with `convex run sampleData:refresh`.
 */
import type { Id } from './_generated/dataModel';
import { internalMutation, type MutationCtx } from './_generated/server';

const HOUR_MS = 60 * 60 * 1000;

type SampleItem = readonly [name: string, price: number];

type SampleSale = {
  key: string;
  title: string;
  area: string;
  wholeSalePrice: number;
  /** Hours left when the sale is first created. */
  firstHoursLeft: number;
  /** Hours left when an ended sale starts over. */
  restartHoursLeft: number;
  items: readonly SampleItem[];
};

const SAMPLE_SALES: readonly SampleSale[] = [
  {
    key: 'jimbaran-villa',
    title: 'Everything from our Jimbaran villa',
    area: 'Jimbaran',
    wholeSalePrice: 13_650_000,
    firstHoursLeft: 51,
    restartHoursLeft: 9 * 24 + 3,
    items: [
      ['Rattan 3-seater sofa', 3_800_000],
      ['Teak coffee table', 1_200_000],
      ["7'2 mini mal surfboard + bag", 2_900_000],
      ['2-door fridge, 250 L', 2_100_000],
      ['Monstera plant in clay pot', 250_000],
      ['Bird of paradise plant', 300_000],
      ['Queen bed frame, teak', 2_400_000],
      ['Queen mattress', 1_500_000],
      ['Outdoor sun loungers (pair)', 1_600_000],
      ['Pool floats and noodles', 150_000],
      ['Bamboo floor lamp', 350_000],
      ['Dining table for six', 2_200_000],
      ['Six woven dining chairs', 1_800_000],
      ['Blender', 300_000],
      ['Ceramic dinner set for six', 450_000],
      ['Beach towels (set of four)', 200_000],
    ],
  },
  {
    key: 'ungasan-studio',
    title: 'Home office + studio essentials',
    area: 'Ungasan',
    wholeSalePrice: 4_800_000,
    firstHoursLeft: 30,
    restartHoursLeft: 6 * 24 + 10,
    items: [
      ['Electric standing desk, 140×70', 3_200_000],
      ['Ergonomic office chair', 1_400_000],
      ['27" 4K monitor', 2_600_000],
      ['Monitor arm', 400_000],
      ['Mechanical keyboard', 600_000],
      ['Wireless mouse', 200_000],
      ['Desk lamp', 180_000],
      ['Standing fan', 250_000],
      ['Power strip with surge protector', 120_000],
      ['Laptop stand', 220_000],
      ['Noise-cancelling headphones', 1_300_000],
    ],
  },
  {
    key: 'nusa-dua-kos',
    title: 'Kos room, fully kitted',
    area: 'Nusa Dua',
    wholeSalePrice: 2_400_000,
    firstHoursLeft: 148,
    restartHoursLeft: 8 * 24 + 5,
    items: [
      ['Single mattress', 700_000],
      ['Standing fan', 250_000],
      ['Rice cooker', 300_000],
      ['Frying pan and pot set', 250_000],
      ['Clothes rack', 200_000],
      ['Pothos plant', 80_000],
      ['Mini fridge', 900_000],
      ['Electric kettle', 150_000],
    ],
  },
  {
    key: 'kuta-apartment',
    title: 'Kuta apartment — moving to Ubud',
    area: 'Kuta',
    wholeSalePrice: 9_900_000,
    firstHoursLeft: 122,
    restartHoursLeft: 11 * 24 + 7,
    items: [
      ['Double bed with mattress', 2_800_000],
      ['Front-load washer, 7 kg', 2_700_000],
      ['Arc floor lamp', 450_000],
      ['Non-stick pan set', 400_000],
      ['43" smart TV', 2_300_000],
      ['TV cabinet', 650_000],
      ['Two-seater sofa', 1_900_000],
      ['Wardrobe with mirror', 1_200_000],
      ['Bedside tables (pair)', 500_000],
      ['Microwave', 600_000],
      ['Toaster', 200_000],
      ['Bar stools (pair)', 550_000],
      ['Shoe rack', 150_000],
      ['Bath towels (set of four)', 180_000],
      ['Drying rack', 120_000],
      ['Vacuum cleaner', 800_000],
      ['Wall mirror', 300_000],
    ],
  },
  {
    key: 'uluwatu-house',
    title: 'Uluwatu house clear-out',
    area: 'Bingin',
    wholeSalePrice: 21_000_000,
    firstHoursLeft: 203,
    restartHoursLeft: 12 * 24 + 2,
    items: [
      ['Teak dining table, 8 seats', 4_500_000],
      ['Eight dining chairs', 2_800_000],
      ["9'0 longboard", 3_500_000],
      ["6'0 shortboard", 2_200_000],
      ['Surf rack for scooter', 250_000],
      ['Front-load washer, 8 kg', 3_000_000],
      ['L-shaped sofa', 5_500_000],
      ['Armchair', 1_400_000],
      ['King bed frame', 3_200_000],
      ['King mattress', 2_500_000],
      ['Queen bed with mattress', 3_000_000],
      ['Single beds (pair)', 1_800_000],
      ['Bunk bed', 1_600_000],
      ['Kids’ desk and chair', 700_000],
      ['Bookshelf', 650_000],
      ['Outdoor dining set', 2_900_000],
      ['Hammock with stand', 900_000],
      ['Garden hose and tools', 350_000],
      ['Lawn mower', 1_800_000],
      ['Water dispenser', 600_000],
      ['Gas stove, 2 burners', 700_000],
      ['Large fridge, 350 L', 3_800_000],
      ['Air purifier', 1_100_000],
      ['Ceiling fan', 500_000],
      ['Rattan pendant lamps (three)', 600_000],
      ['Wooden chest', 800_000],
      ['Yoga mats (pair)', 250_000],
      ['Bicycle', 1_500_000],
      ['Kids’ toys box', 300_000],
      ['Potted palms (three)', 450_000],
      ['Beach umbrella', 200_000],
    ],
  },
  {
    key: 'seminyak-flat',
    title: 'Seminyak flat, two bedrooms',
    area: 'Seminyak',
    wholeSalePrice: 7_200_000,
    firstHoursLeft: 75,
    restartHoursLeft: 7 * 24 + 15,
    items: [
      ['Velvet sofa', 2_600_000],
      ['32" monitor', 2_400_000],
      ['Table lamp', 200_000],
      ['Queen bed with mattress', 2_700_000],
      ['Double bed with mattress', 2_200_000],
      ['Rug, 2×3 m', 700_000],
      ['Round dining table', 900_000],
      ['Four dining chairs', 800_000],
      ['Espresso machine', 1_800_000],
      ['Air fryer', 600_000],
      ['Standing fan', 250_000],
      ['Wall art prints (three)', 300_000],
    ],
  },
  {
    key: 'sanur-house',
    title: 'Sanur family home',
    area: 'Sanur',
    wholeSalePrice: 18_000_000,
    firstHoursLeft: 99,
    restartHoursLeft: 10 * 24 + 20,
    items: [
      ['Extendable dining table', 3_000_000],
      ['Side-by-side fridge', 5_200_000],
      ['King bed with mattress', 4_200_000],
      ['Monstera plant in clay pot', 250_000],
      ['Three-seater sofa', 3_200_000],
      ['Coffee table', 700_000],
      ['55" smart TV', 4_000_000],
      ['TV console', 900_000],
      ['Kids’ beds (pair)', 2_400_000],
      ['Kids’ wardrobe', 900_000],
      ['High chair', 400_000],
      ['Stroller', 1_200_000],
      ['Washing machine, 8 kg', 2_800_000],
      ['Dishwasher', 3_000_000],
      ['Microwave', 600_000],
      ['Cookware set', 700_000],
      ['Cutlery and glassware', 400_000],
      ['Outdoor table and chairs', 1_800_000],
      ['Barbecue grill', 1_100_000],
      ['Desk', 800_000],
      ['Office chair', 700_000],
      ['Bookshelves (pair)', 900_000],
      ['Floor lamps (pair)', 500_000],
      ['Bicycle with child seat', 1_600_000],
      ['Snorkel sets (four)', 400_000],
      ['Bodyboards (pair)', 350_000],
    ],
  },
  {
    key: 'ubud-homestay',
    title: 'Ubud jungle homestay',
    area: 'Ubud',
    wholeSalePrice: 3_900_000,
    firstHoursLeft: 68,
    restartHoursLeft: 5 * 24 + 18,
    items: [
      ['Bamboo desk', 900_000],
      ['Standing fan', 250_000],
      ['Wok and pan set', 300_000],
      ['Rattan floor lamp', 400_000],
      ['Yoga mat and blocks', 250_000],
      ['Mosquito net and frame', 200_000],
      ['Single bed with mattress', 1_300_000],
      ['Bookshelf', 450_000],
      ['Water filter', 350_000],
    ],
  },
];

export const refresh = internalMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    for (const sample of SAMPLE_SALES) {
      await refreshSale(ctx, sample, now);
    }
  },
});

async function refreshSale(ctx: MutationCtx, sample: SampleSale, now: number) {
  const fields = {
    title: sample.title,
    area: sample.area,
    wholeSalePrice: sample.wholeSalePrice,
    sampleKey: sample.key,
  };
  const existing = await ctx.db
    .query('garageSales')
    .withIndex('by_sampleKey', (q) => q.eq('sampleKey', sample.key))
    .unique();

  if (existing === null) {
    const id = await ctx.db.insert('garageSales', {
      ...fields,
      endsAt: now + sample.firstHoursLeft * HOUR_MS,
    });
    await insertItems(ctx, id, sample.items);
    return;
  }

  await ctx.db.patch(existing._id, {
    ...fields,
    ...(existing.endsAt <= now && {
      endsAt: now + sample.restartHoursLeft * HOUR_MS,
    }),
  });

  const items = await ctx.db
    .query('items')
    .withIndex('by_garageSale', (q) => q.eq('garageSaleId', existing._id))
    .collect();
  const unchanged =
    items.length === sample.items.length &&
    items.every(
      (item, i) =>
        item.name === sample.items[i]?.[0] &&
        item.price === sample.items[i]?.[1],
    );
  if (!unchanged) {
    await Promise.all(items.map((item) => ctx.db.delete(item._id)));
    await insertItems(ctx, existing._id, sample.items);
  }
}

async function insertItems(
  ctx: MutationCtx,
  garageSaleId: Id<'garageSales'>,
  items: readonly SampleItem[],
) {
  for (const [name, price] of items) {
    await ctx.db.insert('items', { garageSaleId, name, price });
  }
}
