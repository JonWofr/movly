import { DeparturesBoard } from '@/components/DeparturesBoard';

export default function Home() {
  return (
    <main className="flex-1">
      <section className="mx-auto flex w-full max-w-[1240px] flex-wrap items-stretch gap-10 px-6 pb-10 pt-14">
        <DeparturesBoard className="flex-[1_1_440px]" />
      </section>
    </main>
  );
}
