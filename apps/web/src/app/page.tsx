import { api } from '@repo/backend/convex/_generated/api';
import { connection } from 'next/server';

import { FurnishByPlaceType } from '@/components/FurnishByPlaceType';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { LastChanceSales } from '@/components/LastChanceSales';
import { SearchBox } from '@/components/SearchBox';
import { SingleItems } from '@/components/SingleItems';
import { preloadEndingSoonest } from '@/lib/endingSoonest';

const DEPARTURES_COUNT = 5;
const LAST_CHANCE_COUNT = 8;
const SINGLE_ITEMS_COUNT = 10;

export default async function Home() {
  // Render on every request, so the preloaded sales are current.
  await connection();
  const now = Date.now();
  const [departures, lastChanceSales, singleItems] = await Promise.all([
    preloadEndingSoonest(api.garageSales.endingSoonest, DEPARTURES_COUNT, now),
    preloadEndingSoonest(api.garageSales.endingSoonest, LAST_CHANCE_COUNT, now),
    preloadEndingSoonest(
      api.items.availableEndingSoonest,
      SINGLE_ITEMS_COUNT,
      now,
    ),
  ]);

  return (
    <main className="flex-1">
      <Hero departures={departures} />
      <SearchBox />
      <LastChanceSales preloaded={lastChanceSales} />
      <FurnishByPlaceType />
      <SingleItems preloaded={singleItems} />
      <HowItWorks />
    </main>
  );
}
