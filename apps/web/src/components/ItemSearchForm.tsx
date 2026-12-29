'use client';

import { categories } from '@repo/backend/convex/model/garageSales';
import { categoryLabels } from '@repo/domain/item';
import {
  conditionFilterLabels,
  conditionFilters,
  itemSearchToParams,
  maxPriceLabel,
  maxPrices,
  transportFilterLabels,
  transportFilters,
} from '@repo/domain/itemSearch';
import { saleEndsLabels, saleEndsOptions } from '@repo/domain/saleSearch';
import { Button } from '@repo/ui/components/button';
import { Field, FieldLabel } from '@repo/ui/components/field';
import { Input } from '@repo/ui/components/input';
import {
  NativeSelect,
  NativeSelectOption,
} from '@repo/ui/components/native-select';
import { useRouter } from 'next/navigation';
import { useId } from 'react';
import { useFormContext } from 'react-hook-form';

import { NearField, SearchRadiusField } from '@/components/SearchAreaFields';
import {
  fieldLabelClassName,
  filterLabelClassName,
  selectClassName,
  type SearchFormValues,
} from '@/components/searchFormValues';

/** The "Single items" tab of the search box. */
export function ItemSearchForm() {
  const router = useRouter();
  const id = useId();
  const { register, handleSubmit } = useFormContext<SearchFormValues>();

  function onSubmit(values: SearchFormValues) {
    const query = new URLSearchParams(
      itemSearchToParams({
        query: values.itemQuery,
        near: values.near?.near,
        radiusKm: values.radiusKm,
        category: categories.find((c) => c === values.category),
        condition: conditionFilters.find((c) => c === values.condition),
        maxPrice: maxPrices.find((price) => String(price) === values.maxPrice),
        transport: values.transport,
        ends: values.itemEnds,
      }),
    ).toString();
    router.push(query ? `/items?${query}` : '/items');
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-start gap-3">
        <Field className="min-w-0 flex-3 basis-80 gap-1.5">
          <FieldLabel htmlFor={`${id}-query`} className={fieldLabelClassName}>
            What are you looking for?
          </FieldLabel>
          <Input
            id={`${id}-query`}
            type="search"
            placeholder="Desk, fridge, surfboard…"
            className="h-12 bg-card px-3.5 md:text-base"
            {...register('itemQuery')}
          />
        </Field>

        <NearField />

        <Button type="submit" size="lg" className="grow self-end sm:grow-0">
          Search items
        </Button>
      </div>

      <div className="flex flex-wrap items-end gap-x-3.5 gap-y-2.5">
        <SearchRadiusField />

        <Field className="w-auto gap-1">
          <FieldLabel
            htmlFor={`${id}-category`}
            className={filterLabelClassName}
          >
            Category
          </FieldLabel>
          <NativeSelect
            id={`${id}-category`}
            className={selectClassName}
            {...register('category')}
          >
            <NativeSelectOption value="">All</NativeSelectOption>
            {categories.map((category) => (
              <NativeSelectOption key={category} value={category}>
                {categoryLabels[category]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>

        <Field className="w-auto gap-1">
          <FieldLabel
            htmlFor={`${id}-condition`}
            className={filterLabelClassName}
          >
            Condition
          </FieldLabel>
          <NativeSelect
            id={`${id}-condition`}
            className={selectClassName}
            {...register('condition')}
          >
            <NativeSelectOption value="">Any</NativeSelectOption>
            {conditionFilters.map((condition) => (
              <NativeSelectOption key={condition} value={condition}>
                {conditionFilterLabels[condition]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>

        <Field className="w-auto gap-1">
          <FieldLabel
            htmlFor={`${id}-max-price`}
            className={filterLabelClassName}
          >
            Max price
          </FieldLabel>
          <NativeSelect
            id={`${id}-max-price`}
            className={selectClassName}
            {...register('maxPrice')}
          >
            <NativeSelectOption value="">Any</NativeSelectOption>
            {maxPrices.map((price) => (
              <NativeSelectOption key={price} value={price}>
                {maxPriceLabel(price)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>

        <Field className="w-auto gap-1">
          <FieldLabel
            htmlFor={`${id}-transport`}
            className={filterLabelClassName}
          >
            I can transport by
          </FieldLabel>
          <NativeSelect
            id={`${id}-transport`}
            className={selectClassName}
            {...register('transport')}
          >
            {transportFilters.map((transport) => (
              <NativeSelectOption key={transport} value={transport}>
                {transportFilterLabels[transport]}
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
            {...register('itemEnds')}
          >
            {saleEndsOptions.map((option) => (
              <NativeSelectOption key={option} value={option}>
                {saleEndsLabels[option]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
      </div>
    </form>
  );
}
