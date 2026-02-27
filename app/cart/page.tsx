'use client';

import Link from 'next/link';
import { useCart } from '@/components/store/cart-context';
import { formatINR } from '@/lib/utils';

export default function CartPage() {
  const { items, updateQty, total } = useCart();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Your cart</h1>
      {items.length === 0 ? <p>No items yet.</p> : items.map((item) => (
        <div key={item.product.id} className="glass flex items-center justify-between rounded-2xl p-4">
          <div>
            <p className="font-semibold">{item.product.name}</p>
            <p className="text-sm text-slate-600">{formatINR(item.product.price)}</p>
          </div>
          <input type="number" min={1} value={item.quantity} onChange={(e) => updateQty(item.product.id, Number(e.target.value))} className="w-20 rounded-xl border p-2" />
        </div>
      ))}
      <div className="glass rounded-2xl p-4">
        <p className="font-semibold">Total: {formatINR(total)}</p>
        <Link href="/checkout" className="mt-3 inline-block rounded-[14px] bg-violet-700 px-4 py-2 text-white">Proceed to checkout</Link>
      </div>
    </div>
  );
}
