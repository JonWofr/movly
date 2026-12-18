import Link from 'next/link';

const reassurances = [
  'Move-out date on every sale',
  'Meet, check and pay in person',
  'Search within any distance',
];

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-[1240px] flex-wrap items-stretch gap-10 px-6 pb-10 pt-14">
      <div className="flex min-w-0 flex-[1_1_520px] flex-col justify-center gap-6">
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-urgent" />
          For anyone moving out of Bali or across the island
        </p>
        <h1 className="text-[clamp(40px,5.2vw,68px)] font-bold leading-[1.02] tracking-[-0.035em]">
          Moving out? Sell your whole home before you go.
        </h1>
        <p className="max-w-[560px] text-[19px] leading-[1.55] text-muted-foreground">
          Put everything you own on one garage-sale page with your move-out
          date. Buyers nearby find it, meet you, pay you directly and take it
          home.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/garage-sales/new"
            className="inline-flex min-h-[52px] items-center py-3 gap-2.5 rounded-xl bg-primary px-6 text-[17px] font-semibold text-primary-foreground no-underline hover:text-primary-foreground hover:no-underline hover:opacity-90"
          >
            Start a garage sale
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <a
            href="#search"
            className="inline-flex min-h-[52px] items-center py-3 rounded-xl border border-input bg-card px-6 text-[17px] font-semibold text-foreground no-underline hover:bg-accent hover:no-underline"
          >
            I&apos;m moving in — find sales near me
          </a>
        </div>
        <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] text-muted-foreground">
          {reassurances.map((text) => (
            <li key={text} className="flex items-center gap-2">
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 text-calm-foreground"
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
