'use client';

import * as Dialog from '@radix-ui/react-dialog';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Product } from '@/lib/types';
import { ProductCard } from './product-card';
import { formatINR } from '@/lib/utils';

export function ShopView({ products, categories }: { products: Product[]; categories: string[] }) {
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(3000);
  const [active, setActive] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    let rows = products.filter((product) => (category === 'All' ? true : product.category === category) && product.price <= maxPrice);
    if (sort === 'low') rows = rows.sort((a, b) => a.price - b.price);
    if (sort === 'high') rows = rows.sort((a, b) => b.price - a.price);
    return rows;
  }, [products, category, sort, maxPrice]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Shop products</h1>
      <div className="glass grid gap-4 rounded-2xl p-4 md:grid-cols-4">
        <select onChange={(e) => setCategory(e.target.value)} className="rounded-xl border p-2">
          <option>All</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <input type="range" min={500} max={5000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
        <p className="text-sm">Up to {formatINR(maxPrice)}</p>
        <select onChange={(e) => setSort(e.target.value)} className="rounded-xl border p-2">
          <option value="featured">Featured</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {filtered.map((product) => (
          <div key={product.id}>
            <ProductCard product={product} />
            <button className="mt-2 text-sm text-violet-700" onClick={() => setActive(product)}>Quick view</button>
          </div>
        ))}
      </div>

      <Dialog.Root open={!!active} onOpenChange={() => setActive(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/30" />
          <Dialog.Content className="glass fixed left-1/2 top-1/2 w-[90vw] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-2xl p-5">
            {active && (
              <div>
                <Image src={active.images[0]} alt={active.name} width={600} height={400} className="h-56 w-full rounded-xl object-cover" />
                <h3 className="mt-3 text-xl font-semibold">{active.name}</h3>
                <p className="text-sm text-slate-600">{active.description}</p>
                <p className="mt-2 font-semibold">{formatINR(active.price)}</p>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
