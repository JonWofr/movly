'use client';

import { searchRadiiKm } from '@repo/domain/saleSearch';
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@repo/ui/components/combobox';
import { Field, FieldError, FieldLabel } from '@repo/ui/components/field';
import {
  InputGroupAddon,
  InputGroupButton,
} from '@repo/ui/components/input-group';
import { ToggleGroup, ToggleGroupItem } from '@repo/ui/components/toggle-group';
import { LocateFixed, MapPin } from 'lucide-react';
import { useId, useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import {
  fieldLabelClassName,
  placeOptions,
  type NearOption,
  type SearchFormValues,
} from '@/components/searchFormValues';

/** "Near": a place in Bali, typed with suggestions or the visitor's position. */
export function NearField() {
  const id = useId();
  const [locating, setLocating] = useState(false);
  const {
    control,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useFormContext<SearchFormValues>();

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

  return (
    <Field
      className="min-w-0 flex-2 basis-60 gap-1.5"
      data-invalid={errors.near ? true : undefined}
    >
      <FieldLabel htmlFor={`${id}-near`} className={fieldLabelClassName}>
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
                <MapPin aria-hidden="true" className="size-5 text-foreground" />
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
  );
}

/** How far around the chosen place to look; disabled until there is one. */
export function SearchRadiusField() {
  const id = useId();
  const { control, watch } = useFormContext<SearchFormValues>();
  const hasPlace = watch('near') !== null;

  return (
    <>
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
    </>
  );
}
