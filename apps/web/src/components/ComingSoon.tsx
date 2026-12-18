import Link from 'next/link';

export function ComingSoon({ title }: { title: string }) {
  return (
    <main className="mx-auto w-full max-w-[1240px] flex-1 px-6 py-16">
      <h1 className="font-heading text-3xl font-bold tracking-tight">
        {title}
      </h1>
      <p className="mt-3 text-muted-foreground">
        This part of Movly is coming soon.
      </p>
      <Link href="/" className="mt-6 inline-block underline">
        Back to the home page
      </Link>
    </main>
  );
}
