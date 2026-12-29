import { FurnishByPlaceType } from '@/components/FurnishByPlaceType';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <FurnishByPlaceType />
      <HowItWorks />
    </main>
  );
}
