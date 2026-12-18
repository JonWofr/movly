import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-[1240px] flex-wrap justify-between gap-4 px-6 pb-10 pt-12 text-sm text-muted-foreground">
      <span>
        Movly · Second-hand goods only. Movly doesn&apos;t handle payments or
        delivery.
      </span>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
        <Link href="/how-it-works" className="text-muted-foreground underline">
          How it works
        </Link>
      </nav>
    </footer>
  );
}
