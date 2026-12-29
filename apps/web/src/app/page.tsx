import { Hero } from '@/components/Hero';
import { SingleItems } from '@/components/SingleItems';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <SingleItems />
    </main>
  );
}
