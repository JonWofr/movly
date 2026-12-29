import Link from 'next/link';

const steps = [
  {
    title: 'Find a sale nearby',
    body: 'Search around any place in Bali, set how far you’ll travel, and sort by what ends first.',
  },
  {
    title: 'Reserve and agree a time',
    body: 'Request the items you want and chat with the seller to set a meetup before their deadline.',
  },
  {
    title: 'Meet, check, pay directly',
    body: 'Look the items over in person and pay the seller in cash or by transfer. No payment runs through Movly.',
  },
  {
    title: 'Bring your own transport',
    body: 'Each item shows if it fits on a scooter or needs a car or pickup truck. Transport is arranged by you and the seller.',
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="mx-auto w-full max-w-7xl px-6 pt-16"
    >
      <div className="flex flex-col gap-8 rounded-3xl bg-inverse p-6 text-inverse-foreground sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="flex max-w-2xl flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-highlight">
              How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Find it online, sort the rest in person
            </h2>
            <p className="text-base text-inverse-muted-foreground">
              Movly connects you. Payment and transport are arranged directly
              between buyer and seller.
            </p>
          </div>
          <Link
            href="/garage-sales/new"
            className="inline-flex min-h-13 items-center rounded-xl bg-card px-6 text-base font-semibold text-card-foreground no-underline hover:bg-accent hover:text-card-foreground hover:no-underline focus-visible:outline-inverse-foreground"
          >
            Start a garage sale
          </Link>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-2.5 rounded-2xl border border-inverse-border p-5"
            >
              <span
                aria-hidden="true"
                className="font-heading text-base font-semibold tabular-nums text-highlight"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-sans text-lg font-semibold">{step.title}</h3>
              <p className="text-base text-inverse-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
