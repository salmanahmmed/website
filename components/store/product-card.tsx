'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { formatINR } from '@/lib/utils';
import { useCart } from './cart-context';

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="glass rounded-2xl p-4">
      <Link href={`/product/${product.slug}`}>
        <Image src={product.images[0]} alt={product.name} width={500} height={500} className="h-52 w-full rounded-xl object-cover" />
      </Link>
      <div className="mt-3 space-y-2">
        <p className="text-xs text-violet-700">{product.category}</p>
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-slate-600">{product.description}</p>
        <div className="flex items-center justify-between">
          <p className="font-semibold">{formatINR(product.price)}</p>
          <button onClick={() => addItem(product)} className="rounded-[14px] bg-violet-700 px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-400">Add</button>
        </div>
      </div>
    </div>
  );
}
