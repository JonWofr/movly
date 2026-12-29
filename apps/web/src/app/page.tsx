import { Hero } from '@/components/Hero';
import { LastChanceSales } from '@/components/LastChanceSales';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <LastChanceSales />
    </main>
  );
}
