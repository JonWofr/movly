import type {
  Category,
  Condition,
  ItemStatus,
  ItemType,
  MoveType,
  PlaceType,
  Transport,
} from './garageSales';

/**
 * The garage sales shown on the landing page design (Main-v5), with all their
 * items. Item counts, sold counts and savings match the design; the Jimbaran
 * items come from the garage sale design (GarageSale-v5).
 *
 * Times are relative so that the data never goes stale: a sale ends
 * `endsInHours` after it's (re)started, and the seller moves out
 * `moveOutDaysAfterEnd` calendar days after that.
 */

export type SampleItem = {
  name: string;
  price: number;
  category: Category;
  condition: Condition;
  transport: Transport;
  itemType: ItemType;
  status: ItemStatus;
};

export type SampleSale = {
  sampleKey: string;
  title: string;
  area: string;
  placeType: PlaceType;
  placeSize: string;
  moveType: MoveType;
  wholeSalePrice: number;
  endsInHours: number;
  moveOutDaysAfterEnd: number;
  items: SampleItem[];
};

type Row = [string, number, Category, Condition, Transport, ItemType, ItemStatus?];

function items(rows: Row[]): SampleItem[] {
  return rows.map(([name, price, category, condition, transport, itemType, status]) => ({
    name,
    price,
    category,
    condition,
    transport,
    itemType,
    status: status ?? 'available',
  }));
}

export const sampleSales: SampleSale[] = [
  {
    // Design: 5 of 16 sold, Rp 13.650.000, save 30%
    sampleKey: 'jimbaran-villa',
    title: 'Everything from our Jimbaran villa',
    area: 'Jimbaran',
    placeType: 'villa',
    placeSize: '3 bedrooms',
    moveType: 'leaving_bali',
    wholeSalePrice: 13_650_000,
    endsInHours: 51,
    moveOutDaysAfterEnd: 2,
    items: items([
      ['Rattan 3-seater sofa', 3_800_000, 'furniture', 'good', 'pickup_truck', 'sofa'],
      ['Teak dining table + 6 chairs', 5_500_000, 'furniture', 'good', 'pickup_truck', 'table'],
      ['Queen bed frame, teak', 3_200_000, 'furniture', 'good', 'pickup_truck', 'bed', 'reserved'],
      ['Electric standing desk, 140×70', 3_200_000, 'furniture', 'like_new', 'car', 'desk'],
      ['Ergonomic office chair', 1_600_000, 'furniture', 'like_new', 'car', 'chair', 'sold'],
      ['27" 4K monitor', 2_600_000, 'electronics', 'like_new', 'scooter', 'monitor'],
      ['50" smart TV', 2_800_000, 'electronics', 'good', 'car', 'tv', 'sold'],
      ['Wi-Fi mesh router, 2-pack', 650_000, 'electronics', 'like_new', 'scooter', 'router'],
      ['2-door fridge, 250 L', 2_100_000, 'home_appliances', 'good', 'pickup_truck', 'fridge'],
      [
        'Front-load washer, 7 kg',
        2_700_000,
        'home_appliances',
        'good',
        'pickup_truck',
        'washer',
        'reserved',
      ],
      ['Standing fans ×2', 400_000, 'home_appliances', 'good', 'car', 'fan', 'sold'],
      ['Cookware set + knives', 750_000, 'kitchen', 'good', 'scooter', 'cookware'],
      ['Blender + coffee grinder', 600_000, 'kitchen', 'like_new', 'scooter', 'blender'],
      ["7'2 mini mal surfboard + bag", 2_900_000, 'sports', 'good', 'scooter', 'surfboard', 'sold'],
      ['Yoga mats + blocks', 300_000, 'sports', 'good', 'scooter', 'yoga_mat'],
      ['Monstera plants ×4, with pots', 800_000, 'household', 'good', 'car', 'plant', 'sold'],
    ]),
  },
  {
    // Design: 4 of 11 sold, Rp 4.800.000, save 25%
    sampleKey: 'ungasan-home-office',
    title: 'Home office + studio essentials',
    area: 'Ungasan',
    placeType: 'homestay',
    placeSize: 'Studio',
    moveType: 'leaving_bali',
    wholeSalePrice: 4_800_000,
    endsInHours: 30,
    moveOutDaysAfterEnd: 1,
    items: items([
      ['Wooden writing desk', 1_100_000, 'furniture', 'good', 'car', 'desk'],
      ['24" monitor', 1_200_000, 'electronics', 'good', 'scooter', 'monitor'],
      ['Ergonomic office chair', 1_400_000, 'furniture', 'good', 'car', 'chair'],
      ['Standing fan', 200_000, 'home_appliances', 'good', 'scooter', 'fan'],
      ['Teak bookshelf, 5 shelves', 1_100_000, 'furniture', 'good', 'car', 'shelf'],
      ['Mini fridge, 50 L', 1_050_000, 'home_appliances', 'good', 'car', 'fridge'],
      ['Rice cooker + kettle', 350_000, 'kitchen', 'good', 'scooter', 'cookware'],
      ['Single bed', 800_000, 'furniture', 'good', 'pickup_truck', 'bed', 'sold'],
      ['Desk lamp', 150_000, 'household', 'like_new', 'scooter', 'lamp', 'sold'],
      ['Wi-Fi router', 300_000, 'electronics', 'good', 'scooter', 'router', 'sold'],
      ['Pothos plants ×3', 150_000, 'household', 'good', 'scooter', 'plant', 'sold'],
    ]),
  },
  {
    // Design: 1 of 8 sold, Rp 2.400.000, save 20%
    sampleKey: 'nusa-dua-kos',
    title: 'Kos room, fully kitted',
    area: 'Nusa Dua',
    placeType: 'kos',
    placeSize: '1 room',
    moveType: 'moving_within_bali',
    wholeSalePrice: 2_400_000,
    endsInHours: 148,
    moveOutDaysAfterEnd: 2,
    items: items([
      ['Single bed + mattress', 900_000, 'furniture', 'good', 'pickup_truck', 'bed'],
      ['Standing fan', 250_000, 'home_appliances', 'fair', 'scooter', 'fan'],
      ['Pan set + plates for two', 200_000, 'kitchen', 'good', 'scooter', 'cookware', 'reserved'],
      ['Monstera, large', 250_000, 'household', 'good', 'car', 'plant'],
      ['Small study desk', 400_000, 'furniture', 'good', 'car', 'desk'],
      ['24" monitor', 1_200_000, 'electronics', 'good', 'scooter', 'monitor'],
      ['Plastic storage drawers', 120_000, 'household', 'fair', 'car', 'shelf', 'reserved'],
      ['Rice cooker', 150_000, 'kitchen', 'good', 'scooter', 'cookware', 'sold'],
    ]),
  },
  {
    // Design: 3 of 17 sold, Rp 9.900.000, save 20%
    sampleKey: 'kuta-apartment',
    title: 'Kuta apartment — moving to Ubud',
    area: 'Kuta',
    placeType: 'apartment',
    placeSize: '2 bedrooms',
    moveType: 'moving_within_bali',
    wholeSalePrice: 9_900_000,
    endsInHours: 122,
    moveOutDaysAfterEnd: 2,
    items: items([
      ['Queen bed + mattress', 3_000_000, 'furniture', 'good', 'pickup_truck', 'bed'],
      ['Front-load washer, 7 kg', 2_700_000, 'home_appliances', 'good', 'pickup_truck', 'washer'],
      ['Rattan floor lamp', 350_000, 'household', 'good', 'car', 'lamp'],
      ['Cookware set', 400_000, 'kitchen', 'good', 'scooter', 'cookware'],
      ['Mesh office chair', 800_000, 'furniture', 'good', 'car', 'chair'],
      ['Desk fan', 150_000, 'home_appliances', 'good', 'scooter', 'fan'],
      ['Wooden writing desk', 900_000, 'furniture', 'good', 'car', 'desk'],
      ['2-seater sofa', 2_200_000, 'furniture', 'fair', 'pickup_truck', 'sofa'],
      ['Coffee table', 750_000, 'furniture', 'good', 'car', 'table'],
      ['Blender', 250_000, 'kitchen', 'like_new', 'scooter', 'blender'],
      ['Bookshelf', 675_000, 'furniture', 'good', 'car', 'shelf'],
      ['Bedside lamps ×2', 200_000, 'household', 'like_new', 'scooter', 'lamp'],
      ['Fridge, 180 L', 1_600_000, 'home_appliances', 'good', 'pickup_truck', 'fridge', 'reserved'],
      ['Wi-Fi router', 250_000, 'electronics', 'good', 'scooter', 'router', 'reserved'],
      ['Single bed', 700_000, 'furniture', 'good', 'pickup_truck', 'bed', 'sold'],
      ['43" smart TV', 1_800_000, 'electronics', 'good', 'car', 'tv', 'sold'],
      ['Snake plants ×2', 150_000, 'household', 'good', 'scooter', 'plant', 'sold'],
    ]),
  },
  {
    // Design: 6 of 31 sold, Rp 21.000.000, save 25%
    sampleKey: 'uluwatu-house',
    title: 'Uluwatu house clear-out',
    area: 'Bingin',
    placeType: 'house',
    placeSize: '4 bedrooms',
    moveType: 'leaving_bali',
    wholeSalePrice: 21_000_000,
    endsInHours: 203,
    moveOutDaysAfterEnd: 5,
    items: items([
      ['Teak dining table + 8 chairs', 3_200_000, 'furniture', 'good', 'pickup_truck', 'table'],
      ["7'2 mini mal surfboard + bag", 2_900_000, 'sports', 'good', 'scooter', 'surfboard'],
      ['Front-load washer, 8 kg', 1_800_000, 'home_appliances', 'good', 'pickup_truck', 'washer'],
      ['L-shaped sofa', 6_500_000, 'furniture', 'good', 'pickup_truck', 'sofa'],
      ['Teak desk', 2_400_000, 'furniture', 'good', 'pickup_truck', 'desk'],
      ['Gaming chair', 1_600_000, 'furniture', 'like_new', 'car', 'chair'],
      ['32" monitor', 3_400_000, 'electronics', 'like_new', 'car', 'monitor'],
      ['2-door fridge', 2_300_000, 'home_appliances', 'good', 'pickup_truck', 'fridge'],
      ['Wi-Fi mesh router, 3-pack', 450_000, 'electronics', 'like_new', 'scooter', 'router'],
      ['Pedestal fans ×3', 300_000, 'home_appliances', 'good', 'car', 'fan'],
      ['Cookware set', 350_000, 'kitchen', 'good', 'scooter', 'cookware'],
      ['Blender', 200_000, 'kitchen', 'good', 'scooter', 'blender'],
      ['Dinner set for 8', 300_000, 'kitchen', 'good', 'car', 'cookware'],
      ['Floor lamps ×2', 250_000, 'household', 'good', 'car', 'lamp'],
      ['Frangipani tree in a big pot', 200_000, 'household', 'good', 'pickup_truck', 'plant'],
      ['Rattan armchairs ×2', 400_000, 'furniture', 'fair', 'car', 'chair'],
      ['Yoga mat', 100_000, 'sports', 'good', 'scooter', 'yoga_mat'],
      ['Bodyboard + fins', 200_000, 'sports', 'good', 'scooter', 'surfboard'],
      ['Garden tool set', 250_000, 'other', 'good', 'car', 'other'],
      ['Sun loungers ×2', 350_000, 'furniture', 'fair', 'pickup_truck', 'other'],
      ['Shoe rack', 100_000, 'furniture', 'fair', 'car', 'shelf'],
      ['Bedside lamps ×2', 150_000, 'household', 'good', 'scooter', 'lamp'],
      ['Teak coffee table', 300_000, 'furniture', 'good', 'car', 'table'],
      ['Queen bed + mattress', 3_500_000, 'furniture', 'good', 'pickup_truck', 'bed', 'reserved'],
      [
        'Chest freezer, 200 L',
        1_800_000,
        'home_appliances',
        'good',
        'pickup_truck',
        'fridge',
        'reserved',
      ],
      ['King bed frame', 4_000_000, 'furniture', 'good', 'pickup_truck', 'bed', 'sold'],
      ['Single beds ×2', 1_200_000, 'furniture', 'fair', 'pickup_truck', 'bed', 'sold'],
      ['Teak bookshelf', 1_500_000, 'furniture', 'good', 'pickup_truck', 'shelf', 'sold'],
      ['55" smart TV', 3_500_000, 'electronics', 'good', 'car', 'tv', 'sold'],
      ['Bird of paradise plants ×3', 600_000, 'household', 'good', 'car', 'plant', 'sold'],
      ["6'0 shortboard", 1_500_000, 'sports', 'fair', 'scooter', 'surfboard', 'sold'],
    ]),
  },
  {
    // Design: 2 of 12 sold, Rp 7.200.000, save 20%
    sampleKey: 'seminyak-flat',
    title: 'Seminyak flat, two bedrooms',
    area: 'Seminyak',
    placeType: 'apartment',
    placeSize: '2 bedrooms',
    moveType: 'moving_within_bali',
    wholeSalePrice: 7_200_000,
    endsInHours: 75,
    moveOutDaysAfterEnd: 2,
    items: items([
      ['Grey 3-seater sofa', 2_500_000, 'furniture', 'good', 'pickup_truck', 'sofa'],
      ['24" monitor', 1_000_000, 'electronics', 'good', 'scooter', 'monitor'],
      ['Arc floor lamp', 400_000, 'household', 'like_new', 'car', 'lamp'],
      ['Writing desk', 1_500_000, 'furniture', 'good', 'car', 'desk'],
      ['Ceiling-height fan', 300_000, 'home_appliances', 'good', 'car', 'fan'],
      ['Office chair', 700_000, 'furniture', 'fair', 'car', 'chair'],
      ['Bookshelf', 450_000, 'furniture', 'good', 'car', 'shelf'],
      ['Cookware + plates', 350_000, 'kitchen', 'good', 'scooter', 'cookware'],
      ['43" smart TV', 1_800_000, 'electronics', 'good', 'car', 'tv'],
      ['Queen bed + mattress', 2_400_000, 'furniture', 'good', 'pickup_truck', 'bed', 'reserved'],
      ['Monstera in a pot', 300_000, 'household', 'good', 'car', 'plant', 'sold'],
      ['Rattan wardrobe', 1_200_000, 'furniture', 'good', 'pickup_truck', 'shelf', 'sold'],
    ]),
  },
  {
    // Design: 8 of 26 sold, Rp 18.000.000, save 30%
    sampleKey: 'sanur-family-home',
    title: 'Sanur family home',
    area: 'Sanur',
    placeType: 'house',
    placeSize: '3 bedrooms',
    moveType: 'leaving_bali',
    wholeSalePrice: 18_000_000,
    endsInHours: 99,
    moveOutDaysAfterEnd: 2,
    items: items([
      ['Teak dining table + 6 chairs', 5_500_000, 'furniture', 'good', 'pickup_truck', 'table'],
      ['Fridge', 1_900_000, 'home_appliances', 'good', 'pickup_truck', 'fridge'],
      ['Queen bed', 2_800_000, 'furniture', 'good', 'pickup_truck', 'bed'],
      ['Kids desk', 600_000, 'furniture', 'good', 'car', 'desk'],
      ['Bunk bed', 2_200_000, 'furniture', 'good', 'pickup_truck', 'bed'],
      ['Corner sofa', 4_000_000, 'furniture', 'good', 'pickup_truck', 'sofa'],
      ['Front-load washer, 8 kg', 2_500_000, 'home_appliances', 'good', 'pickup_truck', 'washer'],
      ['50" smart TV', 2_600_000, 'electronics', 'good', 'car', 'tv'],
      ['Kids chairs ×2', 200_000, 'furniture', 'good', 'car', 'chair'],
      ['Bookshelves ×2', 900_000, 'furniture', 'good', 'pickup_truck', 'shelf'],
      ['Cookware + dinner set', 600_000, 'kitchen', 'good', 'car', 'cookware'],
      ['Blender', 250_000, 'kitchen', 'good', 'scooter', 'blender'],
      ['Potted palms ×3', 450_000, 'household', 'good', 'pickup_truck', 'plant'],
      ['Floor lamp', 300_000, 'household', 'good', 'car', 'lamp'],
      ['Pedestal fans ×2', 350_000, 'home_appliances', 'good', 'car', 'fan'],
      ['Kids bikes ×2', 600_000, 'sports', 'fair', 'car', 'other'],
      ['King bed + mattress', 3_500_000, 'furniture', 'good', 'pickup_truck', 'bed', 'reserved'],
      ['Rattan lounge chair', 700_000, 'furniture', 'good', 'car', 'chair', 'reserved'],
      ['27" monitor', 1_800_000, 'electronics', 'good', 'scooter', 'monitor', 'sold'],
      ['Office chair', 900_000, 'furniture', 'good', 'car', 'chair', 'sold'],
      ['Single bed', 800_000, 'furniture', 'good', 'pickup_truck', 'bed', 'sold'],
      ['Chest freezer', 1_500_000, 'home_appliances', 'good', 'pickup_truck', 'fridge', 'sold'],
      ['Wi-Fi router', 200_000, 'electronics', 'good', 'scooter', 'router', 'sold'],
      ["6'6 funboard", 1_800_000, 'sports', 'good', 'scooter', 'surfboard', 'sold'],
      ['Yoga mats ×2', 150_000, 'sports', 'good', 'scooter', 'yoga_mat', 'sold'],
      ['Herb planters ×3', 200_000, 'household', 'good', 'car', 'plant', 'sold'],
    ]),
  },
  {
    // Design: 2 of 9 sold, Rp 3.900.000, save 20%
    sampleKey: 'ubud-homestay',
    title: 'Ubud jungle homestay',
    area: 'Ubud',
    placeType: 'homestay',
    placeSize: '1 bedroom',
    moveType: 'leaving_bali',
    wholeSalePrice: 3_900_000,
    endsInHours: 68,
    moveOutDaysAfterEnd: 1,
    items: items([
      ['Bamboo desk', 900_000, 'furniture', 'good', 'car', 'desk'],
      ['Standing fan', 200_000, 'home_appliances', 'good', 'scooter', 'fan'],
      ['Cookware set', 300_000, 'kitchen', 'good', 'scooter', 'cookware'],
      ['Rattan table lamp', 175_000, 'household', 'like_new', 'scooter', 'lamp'],
      ['Office chair', 800_000, 'furniture', 'good', 'car', 'chair'],
      ['24" monitor', 1_100_000, 'electronics', 'good', 'scooter', 'monitor'],
      ['Mini fridge, 90 L', 1_400_000, 'home_appliances', 'good', 'car', 'fridge'],
      ['Double mattress', 1_000_000, 'furniture', 'good', 'pickup_truck', 'bed', 'sold'],
      ['Yoga mat + blocks', 200_000, 'sports', 'good', 'scooter', 'yoga_mat', 'sold'],
    ]),
  },
];
