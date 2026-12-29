'use client';

import { placeTypes } from '@repo/backend/convex/model/garageSales';
import { placeTypeLabels } from '@repo/domain/placeTypes';
import {
  addNeed,
  commonNeeds,
  garageSaleSearchToParams,
  listBudgetLabel,
  listBudgets,
  saleEndsLabels,
  saleEndsOptions,
} from '@repo/domain/saleSearch';
import { Button } from '@repo/ui/components/button';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@repo/ui/components/combobox';
import { Field, FieldDescription, FieldLabel } from '@repo/ui/components/field';
import {
  NativeSelect,
  NativeSelectOption,
} from '@repo/ui/components/native-select';
import { useRouter } from 'next/navigation';
import { useId, useRef, type KeyboardEvent } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { NearField, SearchRadiusField } from '@/components/SearchAreaFields';
import {
  fieldLabelClassName,
  filterLabelClassName,
  selectClassName,
  type SearchFormValues,
} from '@/components/searchFormValues';

/** The "Garage sales" tab of the search box. */
export function GarageSaleSearchForm() {
  const router = useRouter();
  const id = useId();
  const needsAnchor = useComboboxAnchor();
  const highlightedNeed = useRef<string | undefined>(undefined);
  const { control, register, handleSubmit, getValues, setValue, watch } =
    useFormContext<SearchFormValues>();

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

  function onSubmit(values: SearchFormValues) {
    const query = new URLSearchParams(
      garageSaleSearchToParams({
        // A thing typed without pressing Enter still counts.
        needs: addNeed(values.needs, values.needDraft),
        near: values.near?.near,
        radiusKm: values.radiusKm,
        placeType: placeTypes.find((type) => type === values.placeType),
        ends: values.saleEnds,
        budget: listBudgets.find((budget) => String(budget) === values.budget),
      }),
    ).toString();
    router.push(query ? `/garage-sales?${query}` : '/garage-sales');
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start gap-3">
        <Field className="min-w-0 flex-3 basis-80 gap-1.5">
          <FieldLabel htmlFor={`${id}-need`} className={fieldLabelClassName}>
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

        <NearField />

        <Button type="submit" size="lg" className="grow self-end sm:grow-0">
          Find garage sales
        </Button>
      </div>

      <div className="flex flex-wrap items-end gap-x-3.5 gap-y-2.5">
        <SearchRadiusField />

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
            {...register('saleEnds')}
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
