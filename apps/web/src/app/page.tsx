import { Button } from '@repo/ui/components/button';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center gap-3">
      <Button>Default</Button>
      <Button variant="outline">Outline</Button>
    </main>
  );
}
