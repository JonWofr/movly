import { placeTypes } from '@repo/backend/convex/model/garageSales';
import {
  placeTypeExamples,
  placeTypeLabels,
  type PlaceType,
} from '@repo/domain/placeTypes';
import {
  BedSingle,
  Building2,
  DoorOpen,
  Hotel,
  House,
  TreePalm,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';

const icons: Record<PlaceType, LucideIcon> = {
  homestay: DoorOpen,
  guesthouse: Hotel,
  villa: TreePalm,
  apartment: Building2,
  house: House,
  kos: BedSingle,
};

export function FurnishByPlaceType() {
  return (
    <section
      aria-labelledby="furnish-heading"
      className="mx-auto w-full max-w-7xl px-6 pt-16"
    >
      <div className="flex flex-wrap items-center gap-x-10 gap-y-7 rounded-2xl border border-border bg-card p-5 sm:p-8">
        <div className="flex flex-1 basis-xs flex-col gap-2.5">
          <h2
            id="furnish-heading"
            className="text-3xl font-bold tracking-tight"
          >
            Furnish your new place in one pickup
          </h2>
          <p className="text-base text-muted-foreground">
            Moving into a homestay? Browse sales from people leaving one. You
            get the items that fit the space, all from one seller.
          </p>
        </div>
        <ul className="grid min-w-0 flex-2 basis-xl grid-cols-2 gap-3 sm:grid-cols-3">
          {placeTypes.map((placeType) => {
            const Icon = icons[placeType];
            return (
              <li key={placeType} className="flex">
                <Link
                  href={`/garage-sales?placeType=${placeType}`}
                  className="flex min-h-11 flex-1 flex-col gap-2.5 rounded-xl border border-border bg-background p-3 text-foreground no-underline hover:bg-accent hover:text-foreground hover:no-underline sm:p-4"
                >
                  <Icon aria-hidden="true" className="size-7" />
                  <span className="text-base font-semibold">
                    {placeTypeLabels[placeType]}
                  </span>
                  <span className="text-sm leading-snug text-muted-foreground">
                    {placeTypeExamples[placeType]}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
