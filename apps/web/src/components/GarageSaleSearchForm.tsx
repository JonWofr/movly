'use client';

import { Combobox } from '@base-ui/react/combobox';
import { placeTypes } from '@repo/backend/convex/model/garageSales';
import { baliPlaces } from '@repo/domain/baliPlaces';
import { placeTypeLabels, type PlaceType } from '@repo/domain/placeTypes';
import {
  addNeed,
  emptyGarageSaleSearch,
  garageSaleSearchToParams,
  listBudgetLabel,
  listBudgets,
  saleEndsLabels,
  saleEndsOptions,
  searchRadiiKm,
  type ListBudget,
  type SaleEnds,
  type SearchNear,
} from '@repo/domain/saleSearch';
import { cn } from '@repo/ui/lib/utils';
import { LocateFixed, MapPin, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useId, useState, type FormEvent, type KeyboardEvent } from 'react';

/** What the "Near" field can hold: a known place or the visitor's position. */
interface NearOption {
  id: string;
  name: string;
  near: SearchNear;
}

const placeOptions: NearOption[] = baliPlaces.map((place) => ({
  id: place.id,
  name: place.name,
  near: { kind: 'place', placeId: place.id },
}));

const labelClassName = 'text-sm font-semibold text-muted-foreground';
const filterLabelClassName =
  'flex flex-col gap-1 text-xs font-semibold text-muted-foreground';
const selectClassName =
  'h-10 rounded-lg border border-input bg-card px-2.5 text-sm font-medium text-foreground';

export function GarageSaleSearchForm() {
  const router = useRouter();
  const id = useId();

  const [needs, setNeeds] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [near, setNear] = useState<NearOption | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string>();
  const [radiusKm, setRadiusKm] = useState(emptyGarageSaleSearch.radiusKm);
  const [placeType, setPlaceType] = useState<PlaceType>();
  const [ends, setEnds] = useState<SaleEnds>(emptyGarageSaleSearch.ends);
  const [budget, setBudget] = useState<ListBudget>();

  function onNeedKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      setNeeds(addNeed(needs, draft));
      setDraft('');
    } else if (event.key === 'Backspace' && !draft && needs.length > 0) {
      setNeeds(needs.slice(0, -1));
    }
  }

  function locateVisitor() {
    if (!('geolocation' in navigator)) {
      setLocationError('Your browser can’t share your location.');
      return;
    }
    setLocating(true);
    setLocationError(undefined);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        setNear({
          id: 'current-location',
          name: 'Your current location',
          near: {
            kind: 'position',
            lat: coords.latitude,
            lng: coords.longitude,
          },
        });
      },
      () => {
        setLocating(false);
        setLocationError(
          'We couldn’t get your location. Type a place instead.',
        );
      },
      { timeout: 10_000, maximumAge: 5 * 60_000 },
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = new URLSearchParams(
      garageSaleSearchToParams({
        // A thing typed without pressing Enter still counts.
        needs: addNeed(needs, draft),
        near: near?.near,
        radiusKm,
        placeType,
        ends,
        budget,
      }),
    ).toString();
    router.push(query ? `/garage-sales?${query}` : '/garage-sales');
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex min-w-0 flex-3 basis-80 flex-col gap-1.5">
          <label htmlFor={`${id}-need`} className={labelClassName}>
            Everything you need
          </label>
          <div className="flex min-h-12 flex-wrap items-center gap-1.5 rounded-lg border border-input bg-card px-2 py-1 focus-within:ring-2 focus-within:ring-ring">
            {needs.length > 0 && (
              <ul aria-label="Your list" className="contents">
                {needs.map((need) => (
                  <li
                    key={need}
                    className="inline-flex min-h-8 items-center gap-0.5 rounded-full bg-primary pl-3 pr-0.5 text-sm font-semibold text-primary-foreground"
                  >
                    {need}
                    <button
                      type="button"
                      aria-label={`Remove ${need}`}
                      onClick={() => setNeeds(needs.filter((n) => n !== need))}
                      className="flex size-7 items-center justify-center rounded-full outline-none hover:bg-primary-foreground/15 focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X aria-hidden="true" className="size-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <input
              id={`${id}-need`}
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onNeedKeyDown}
              placeholder="Add a thing, press Enter"
              enterKeyHint="enter"
              className="h-9 min-w-28 flex-1 basis-36 bg-transparent px-1.5 text-base text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-2 basis-60 flex-col gap-1.5">
          <label htmlFor={`${id}-near`} className={labelClassName}>
            Near
          </label>
          <Combobox.Root<NearOption>
            items={placeOptions}
            value={near}
            onValueChange={(value) => {
              setNear(value);
              setLocationError(undefined);
            }}
            itemToStringLabel={(option) => option.name}
            isItemEqualToValue={(item, value) => item.id === value.id}
            autoHighlight
          >
            <Combobox.InputGroup className="flex h-12 items-center gap-2 rounded-lg border border-input bg-card pl-3 focus-within:ring-2 focus-within:ring-ring">
              <MapPin aria-hidden="true" className="size-5 shrink-0" />
              <Combobox.Input
                id={`${id}-near`}
                placeholder="All of Bali"
                className="h-11 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
              />
              {near && (
                <Combobox.Clear
                  aria-label="Clear place, search all of Bali"
                  className="flex size-11 shrink-0 items-center justify-center rounded-lg outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X aria-hidden="true" className="size-4" />
                </Combobox.Clear>
              )}
              <button
                type="button"
                aria-label="Use my current location"
                onClick={locateVisitor}
                disabled={locating}
                className="flex size-11 shrink-0 items-center justify-center rounded-lg outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:animate-pulse"
              >
                <LocateFixed aria-hidden="true" className="size-5" />
              </button>
            </Combobox.InputGroup>
            <Combobox.Portal>
              <Combobox.Positioner sideOffset={4} className="z-50 outline-none">
                <Combobox.Popup className="w-(--anchor-width) max-w-(--available-width) rounded-lg border border-border bg-popover text-popover-foreground shadow-md">
                  <Combobox.Empty className="px-3 py-2.5 text-sm text-muted-foreground empty:hidden">
                    No matching place in Bali.
                  </Combobox.Empty>
                  <Combobox.List className="max-h-72 overflow-y-auto overscroll-contain py-1 data-empty:p-0">
                    {(option: NearOption) => (
                      <Combobox.Item
                        key={option.id}
                        value={option}
                        className="flex min-h-11 cursor-default select-none items-center gap-2 px-3 text-base outline-none data-highlighted:bg-accent"
                      >
                        <MapPin
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-foreground"
                        />
                        {option.name}
                      </Combobox.Item>
                    )}
                  </Combobox.List>
                </Combobox.Popup>
              </Combobox.Positioner>
            </Combobox.Portal>
          </Combobox.Root>
        </div>

        <button
          type="submit"
          className="inline-flex h-12 grow items-center justify-center whitespace-nowrap sm:grow-0 rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Find garage sales
        </button>
      </div>

      <p role="status" className="text-sm text-destructive empty:hidden">
        {locationError}
      </p>

      <div className="flex flex-wrap items-end gap-x-3.5 gap-y-2.5">
        <div
          role="group"
          aria-label="Search radius"
          aria-describedby={near ? undefined : `${id}-radius-hint`}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {searchRadiiKm.map((km) => (
            <button
              key={km}
              type="button"
              aria-pressed={km === radiusKm}
              disabled={!near}
              onClick={() => setRadiusKm(km)}
              className={cn(
                'min-h-9 min-w-14 rounded-md px-3 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
                km === radiusKm
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground enabled:hover:bg-accent',
              )}
            >
              +{km} km
            </button>
          ))}
          <span id={`${id}-radius-hint`} className="sr-only">
            Choose a place first
          </span>
        </div>

        <label className={filterLabelClassName}>
          Type of place
          <select
            value={placeType ?? ''}
            onChange={(event) =>
              setPlaceType(
                placeTypes.find((type) => type === event.target.value),
              )
            }
            className={selectClassName}
          >
            <option value="">Any</option>
            {placeTypes.map((type) => (
              <option key={type} value={type}>
                {placeTypeLabels[type]}
              </option>
            ))}
          </select>
        </label>

        <label className={filterLabelClassName}>
          Sale ends
          <select
            value={ends}
            onChange={(event) =>
              setEnds(
                saleEndsOptions.find(
                  (option) => option === event.target.value,
                ) ?? emptyGarageSaleSearch.ends,
              )
            }
            className={selectClassName}
          >
            {saleEndsOptions.map((option) => (
              <option key={option} value={option}>
                {saleEndsLabels[option]}
              </option>
            ))}
          </select>
        </label>

        <label className={filterLabelClassName}>
          Budget for your list
          <select
            value={budget ?? ''}
            onChange={(event) =>
              setBudget(
                listBudgets.find(
                  (option) => String(option) === event.target.value,
                ),
              )
            }
            className={selectClassName}
          >
            <option value="">Any</option>
            {listBudgets.map((option) => (
              <option key={option} value={option}>
                {listBudgetLabel(option)}
              </option>
            ))}
          </select>
        </label>

        <p className="text-sm text-muted-foreground">
          Sales with the most of your list come first.
        </p>
      </div>
    </form>
  );
}
