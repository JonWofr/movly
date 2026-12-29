'use client';

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@repo/ui/components/tabs';
import { House, Tag } from 'lucide-react';
import { FormProvider, useForm } from 'react-hook-form';

import { GarageSaleSearchForm } from '@/components/GarageSaleSearchForm';
import { ItemSearchForm } from '@/components/ItemSearchForm';
import {
  searchFormDefaults,
  type SearchFormValues,
} from '@/components/searchFormValues';

const triggerClassName =
  'min-h-14 gap-2 rounded-none text-base data-active:font-bold group-data-horizontal/tabs:after:bottom-0 group-data-horizontal/tabs:after:h-0.75 [&_svg:not([class*=size-])]:size-5';

/** The search on the home page, for garage sales or single items. */
export function SearchBox() {
  // One form for both tabs, so switching keeps what the visitor chose.
  const form = useForm<SearchFormValues>({
    defaultValues: searchFormDefaults,
  });

  return (
    <section
      id="search"
      aria-label="Search"
      className="mx-auto w-full max-w-7xl scroll-mt-6 px-6"
    >
      <FormProvider {...form}>
        <Tabs
          defaultValue="sales"
          className="gap-0 overflow-hidden rounded-2xl border border-border bg-card"
        >
          <TabsList
            variant="line"
            aria-label="What are you looking for?"
            className="w-full gap-0 border-b border-border p-0 group-data-horizontal/tabs:h-auto"
          >
            <TabsTrigger value="sales" className={triggerClassName}>
              <House aria-hidden="true" />
              Garage sales
            </TabsTrigger>
            <TabsTrigger value="items" className={triggerClassName}>
              <Tag aria-hidden="true" />
              Single items
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="sales"
            className="p-5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
          >
            <GarageSaleSearchForm />
          </TabsContent>
          <TabsContent
            value="items"
            className="p-5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
          >
            <ItemSearchForm />
          </TabsContent>
        </Tabs>
      </FormProvider>
    </section>
  );
}
