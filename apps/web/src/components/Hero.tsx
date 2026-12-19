import Link from 'next/link';

const reassurances = [
  'Move-out date on every sale',
  'Meet, check and pay in person',
  'Search within any distance',
];

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-wrap items-stretch gap-10 px-6 pb-10 pt-14">
      <div className="flex min-w-0 flex-1 basis-lg flex-col justify-center gap-6">
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-urgent" />
          For anyone moving out of Bali or across the island
        </p>
        <h1 className="text-4xl font-bold leading-none tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
          Moving out? Sell your whole home before you go.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Put everything you own on one garage-sale page with your move-out
          date. Buyers nearby find it, meet you, pay you directly and take it
          home.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/garage-sales/new"
            className="inline-flex items-center gap-2.5 rounded-xl bg-primary px-6 py-3 text-lg font-semibold text-primary-foreground no-underline hover:text-primary-foreground hover:no-underline hover:opacity-90"
          >
            Start a garage sale
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a
            href="#search"
            className="inline-flex items-center rounded-xl border border-input bg-card px-6 py-3 text-lg font-semibold text-foreground no-underline hover:bg-accent hover:no-underline"
          >
            I&apos;m moving in — find sales near me
          </a>
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2.5 text-base text-muted-foreground">
          {reassurances.map((text) => (
            <li key={text} className="flex items-center gap-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5 shrink-0 text-calm-foreground"
              >
                <path d="M5 12l5 5 9-10" />
              </svg>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
