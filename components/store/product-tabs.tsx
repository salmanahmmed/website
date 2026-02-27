'use client';

import * as Tabs from '@radix-ui/react-tabs';
import { Product } from '@/lib/types';

export function ProductTabs({ product }: { product: Product }) {
  return (
    <Tabs.Root defaultValue="details" className="glass rounded-2xl p-5">
      <Tabs.List className="flex gap-2">
        <Tabs.Trigger value="details" className="rounded-xl bg-white px-3 py-2 text-sm">Details</Tabs.Trigger>
        <Tabs.Trigger value="shipping" className="rounded-xl bg-white px-3 py-2 text-sm">Shipping</Tabs.Trigger>
        <Tabs.Trigger value="returns" className="rounded-xl bg-white px-3 py-2 text-sm">Returns</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="details" className="mt-4 text-sm text-slate-600">{product.longDescription}</Tabs.Content>
      <Tabs.Content value="shipping" className="mt-4 text-sm text-slate-600">Ships from India in 24-48 hours.</Tabs.Content>
      <Tabs.Content value="returns" className="mt-4 text-sm text-slate-600">7-day easy return for unopened products.</Tabs.Content>
    </Tabs.Root>
  );
}
