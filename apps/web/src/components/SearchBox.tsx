'use client';

import { Tabs } from '@base-ui/react/tabs';
import { House, Tag } from 'lucide-react';

import { GarageSaleSearchForm } from '@/components/GarageSaleSearchForm';

const tabClassName =
  'flex min-h-14 flex-1 items-center justify-center gap-2 bg-card px-3 text-sm font-medium sm:text-base text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring data-active:font-bold data-active:text-foreground border-b-3 border-transparent data-active:border-foreground';

/** The search on the home page, for garage sales or single items. */
export function SearchBox() {
  return (
    <section
      id="search"
      aria-label="Search"
      className="mx-auto w-full max-w-7xl scroll-mt-6 px-6"
    >
      <Tabs.Root
        defaultValue="sales"
        className="overflow-hidden rounded-2xl border border-border bg-card"
      >
        <Tabs.List
          aria-label="What are you looking for?"
          className="flex border-b border-border"
        >
          <Tabs.Tab value="sales" className={tabClassName}>
            <House aria-hidden="true" className="size-5" />
            Garage sales
          </Tabs.Tab>
          <Tabs.Tab value="items" className={tabClassName}>
            <Tag aria-hidden="true" className="size-5" />
            Single items
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel
          value="sales"
          className="p-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <GarageSaleSearchForm />
        </Tabs.Panel>
        <Tabs.Panel
          value="items"
          className="p-5 text-base text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          Searching for single items is coming soon.
        </Tabs.Panel>
      </Tabs.Root>
    </section>
  );
}
