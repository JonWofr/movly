import { FurnishByPlaceType } from '@/components/FurnishByPlaceType';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { LastChanceSales } from '@/components/LastChanceSales';
import { SearchBox } from '@/components/SearchBox';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <SearchBox />
      <LastChanceSales />
      <FurnishByPlaceType />
      <HowItWorks />
    </main>
  );
}
