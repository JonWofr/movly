'use client';

import { placeTypes } from '@repo/backend/convex/model/garageSales';
import { baliPlaces } from '@repo/domain/baliPlaces';
import { placeTypeLabels } from '@repo/domain/placeTypes';
import {
  addNeed,
  commonNeeds,
  emptyGarageSaleSearch,
  garageSaleSearchToParams,
  listBudgetLabel,
  listBudgets,
  saleEndsLabels,
  saleEndsOptions,
  searchRadiiKm,
  type SaleEnds,
  type SearchNear,
  type SearchRadiusKm,
} from '@repo/domain/saleSearch';
import { Button } from '@repo/ui/components/button';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@repo/ui/components/combobox';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@repo/ui/components/field';
import {
  InputGroupAddon,
  InputGroupButton,
} from '@repo/ui/components/input-group';
import {
  NativeSelect,
  NativeSelectOption,
} from '@repo/ui/components/native-select';
import { ToggleGroup, ToggleGroupItem } from '@repo/ui/components/toggle-group';
import { LocateFixed, MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Controller, useForm } from 'react-hook-form';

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

interface FormValues {
  needs: string[];
  /** Typed into "Everything you need" but not added yet. */
  needDraft: string;
  near: NearOption | null;
  radiusKm: SearchRadiusKm;
  /** Empty means any. */
  placeType: string;
  ends: SaleEnds;
  /** Empty means any. */
  budget: string;
}

const defaultValues: FormValues = {
  needs: [],
  needDraft: '',
  near: null,
  radiusKm: emptyGarageSaleSearch.radiusKm,
  placeType: '',
  ends: emptyGarageSaleSearch.ends,
  budget: '',
};

const filterLabelClassName = 'text-xs font-semibold text-muted-foreground';
const selectClassName =
  '[&_select]:h-10 [&_select]:bg-card [&_select]:font-medium';

export function GarageSaleSearchForm() {
  const router = useRouter();
  const id = useId();
  const needsAnchor = useComboboxAnchor();
  const highlightedNeed = useRef<string | undefined>(undefined);
  const [locating, setLocating] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    getValues,
    setValue,
    setError,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm<FormValues>({ defaultValues });

  const hasPlace = watch('near') !== null;

  function onNeedKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    // Enter on a suggestion picks it; otherwise it adds what was typed.
    if (
      event.key === ',' ||
      (event.key === 'Enter' && !highlightedNeed.current)
    ) {
      const draft = getValues('needDraft');
      if (!draft.trim()) return;
      event.preventDefault();
      setValue('needs', addNeed(getValues('needs'), draft));
      setValue('needDraft', '');
    }
  }

  function locateVisitor() {
    if (!('geolocation' in navigator)) {
      setError('near', { message: 'Your browser can’t share your location.' });
      return;
    }
    setLocating(true);
    clearErrors('near');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        setValue('near', {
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
        setError('near', {
          message: 'We couldn’t get your location. Type a place instead.',
        });
      },
      { timeout: 10_000, maximumAge: 5 * 60_000 },
    );
  }

  function onSubmit(values: FormValues) {
    const query = new URLSearchParams(
      garageSaleSearchToParams({
        // A thing typed without pressing Enter still counts.
        needs: addNeed(values.needs, values.needDraft),
        near: values.near?.near,
        radiusKm: values.radiusKm,
        placeType: placeTypes.find((type) => type === values.placeType),
        ends: values.ends,
        budget: listBudgets.find((budget) => String(budget) === values.budget),
      }),
    ).toString();
    router.push(query ? `/garage-sales?${query}` : '/garage-sales');
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start gap-3">
        <Field className="min-w-0 flex-3 basis-80 gap-1.5">
          <FieldLabel
            htmlFor={`${id}-need`}
            className="text-sm font-semibold text-muted-foreground"
          >
            Everything you need
          </FieldLabel>
          <Controller
            control={control}
            name="needs"
            render={({ field }) => (
              <Combobox
                items={commonNeeds}
                multiple
                value={field.value}
                onValueChange={(needs: string[]) => {
                  field.onChange(needs);
                  setValue('needDraft', '');
                }}
                inputValue={watch('needDraft')}
                onInputValueChange={(draft) => setValue('needDraft', draft)}
                onItemHighlighted={(need: string | undefined) => {
                  highlightedNeed.current = need;
                }}
              >
                <ComboboxChips
                  ref={needsAnchor}
                  className="min-h-12 gap-1.5 bg-card px-2 py-1 has-data-[slot=combobox-chip]:px-2"
                >
                  <ComboboxValue>
                    {(needs: string[]) => (
                      <>
                        {needs.map((need) => (
                          <ComboboxChip
                            key={need}
                            removeLabel={`Remove ${need}`}
                            className="h-8 rounded-full bg-primary pl-3 text-sm font-semibold text-primary-foreground [&_[data-slot=combobox-chip-remove]]:ml-0 [&_[data-slot=combobox-chip-remove]]:size-7 [&_[data-slot=combobox-chip-remove]]:rounded-full [&_[data-slot=combobox-chip-remove]]:opacity-100"
                          >
                            {need}
                          </ComboboxChip>
                        ))}
                        <ComboboxChipsInput
                          id={`${id}-need`}
                          placeholder="Add a thing, press Enter"
                          onKeyDown={onNeedKeyDown}
                          className="h-9 min-w-28 basis-36 bg-transparent px-1.5 text-base placeholder:text-muted-foreground"
                        />
                      </>
                    )}
                  </ComboboxValue>
                </ComboboxChips>
                <ComboboxContent anchor={needsAnchor}>
                  <ComboboxEmpty>
                    Press Enter to add it to your list.
                  </ComboboxEmpty>
                  <ComboboxList>
                    {(need: string) => (
                      <ComboboxItem
                        key={need}
                        value={need}
                        className="min-h-9 text-base"
                      >
                        {need}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            )}
          />
        </Field>

        <Field
          className="min-w-0 flex-2 basis-60 gap-1.5"
          data-invalid={errors.near ? true : undefined}
        >
          <FieldLabel
            htmlFor={`${id}-near`}
            className="text-sm font-semibold text-muted-foreground"
          >
            Near
          </FieldLabel>
          <Controller
            control={control}
            name="near"
            render={({ field }) => (
              <Combobox
                items={placeOptions}
                value={field.value}
                onValueChange={(near: NearOption | null) => {
                  field.onChange(near);
                  clearErrors('near');
                }}
                itemToStringLabel={(option: NearOption) => option.name}
                isItemEqualToValue={(item: NearOption, value: NearOption) =>
                  item.id === value.id
                }
                autoHighlight
              >
                <ComboboxInput
                  id={`${id}-near`}
                  placeholder="All of Bali"
                  showTrigger={false}
                  showClear={field.value !== null}
                  aria-invalid={errors.near ? true : undefined}
                  className="h-12 w-full bg-card [&_input]:text-base"
                >
                  <InputGroupAddon align="inline-start">
                    <MapPin
                      aria-hidden="true"
                      className="size-5 text-foreground"
                    />
                  </InputGroupAddon>
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton
                      size="icon-sm"
                      aria-label="Use my current location"
                      onClick={locateVisitor}
                      disabled={locating}
                      className="size-10 text-foreground disabled:animate-pulse"
                    >
                      <LocateFixed aria-hidden="true" className="size-5" />
                    </InputGroupButton>
                  </InputGroupAddon>
                </ComboboxInput>
                <ComboboxContent>
                  <ComboboxEmpty>No matching place in Bali.</ComboboxEmpty>
                  <ComboboxList>
                    {(option: NearOption) => (
                      <ComboboxItem
                        key={option.id}
                        value={option}
                        className="min-h-9 text-base"
                      >
                        <MapPin
                          aria-hidden="true"
                          className="text-muted-foreground"
                        />
                        {option.name}
                      </ComboboxItem>
                    )}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            )}
          />
          <FieldError errors={[errors.near]} />
        </Field>

        <Button type="submit" size="lg" className="grow self-end sm:grow-0">
          Find garage sales
        </Button>
      </div>

      <div className="flex flex-wrap items-end gap-x-3.5 gap-y-2.5">
        <Controller
          control={control}
          name="radiusKm"
          render={({ field }) => (
            <ToggleGroup
              aria-label="Search radius"
              aria-describedby={hasPlace ? undefined : `${id}-radius-hint`}
              value={[String(field.value)]}
              onValueChange={(value: string[]) => {
                const km = searchRadiiKm.find((r) => String(r) === value[0]);
                if (km) field.onChange(km);
              }}
              disabled={!hasPlace}
              spacing={1}
              className="flex-wrap bg-muted p-1"
            >
              {searchRadiiKm.map((km) => (
                <ToggleGroupItem
                  key={km}
                  value={String(km)}
                  className="h-9 px-3 font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                >
                  +{km} km
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
        />
        <span id={`${id}-radius-hint`} className="sr-only">
          Choose a place first
        </span>

        <Field className="w-auto gap-1">
          <FieldLabel
            htmlFor={`${id}-place-type`}
            className={filterLabelClassName}
          >
            Type of place
          </FieldLabel>
          <NativeSelect
            id={`${id}-place-type`}
            className={selectClassName}
            {...register('placeType')}
          >
            <NativeSelectOption value="">Any</NativeSelectOption>
            {placeTypes.map((type) => (
              <NativeSelectOption key={type} value={type}>
                {placeTypeLabels[type]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>

        <Field className="w-auto gap-1">
          <FieldLabel htmlFor={`${id}-ends`} className={filterLabelClassName}>
            Sale ends
          </FieldLabel>
          <NativeSelect
            id={`${id}-ends`}
            className={selectClassName}
            {...register('ends')}
          >
            {saleEndsOptions.map((option) => (
              <NativeSelectOption key={option} value={option}>
                {saleEndsLabels[option]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>

        <Field className="w-auto gap-1">
          <FieldLabel htmlFor={`${id}-budget`} className={filterLabelClassName}>
            Budget for your list
          </FieldLabel>
          <NativeSelect
            id={`${id}-budget`}
            className={selectClassName}
            {...register('budget')}
          >
            <NativeSelectOption value="">Any</NativeSelectOption>
            {listBudgets.map((budget) => (
              <NativeSelectOption key={budget} value={budget}>
                {listBudgetLabel(budget)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>

        <FieldDescription className="text-sm">
          Sales with the most of your list come first.
        </FieldDescription>
      </div>
    </form>
  );
}
