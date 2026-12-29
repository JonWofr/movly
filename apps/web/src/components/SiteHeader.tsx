import Link from 'next/link';

import LogoMark from '@/assets/logo-mark.svg';

const navLinks = [
  { href: '/garage-sales', label: 'Garage sales' },
  { href: '/items', label: 'Items' },
  { href: '/#how-it-works', label: 'How it works' },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-3.5">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground no-underline hover:text-foreground"
        >
          <LogoMark />
          <span className="font-heading text-2xl font-bold tracking-tight">
            Movly
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="flex flex-1 flex-wrap gap-x-6 gap-y-1 text-base font-medium"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2.5 text-foreground no-underline hover:text-urgent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/garage-sales/new"
          className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground no-underline hover:text-primary-foreground hover:opacity-90"
        >
          Start a garage sale
        </Link>
      </div>
    </header>
  );
}
