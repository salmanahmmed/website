'use client';

import { toast } from 'sonner';
import { Product } from '@/lib/types';
import { useCart } from './cart-context';

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();

  const buyNow = async () => {
    const response = await fetch('/api/checkout', { method: 'POST', body: JSON.stringify({ productId: product.id }) });
    if (!response.ok) {
      toast.error('Unable to start Razorpay checkout.');
      return;
    }
    toast.success('Razorpay order created. Connect frontend popup in production.');
  };

  return (
    <div className="mt-6 space-y-3">
      <div className="flex gap-2">
        {product.variants.map((variant) => (
          <span key={variant.id} className="rounded-full bg-white/80 px-3 py-1 text-xs">{variant.name}: {variant.value}</span>
        ))}
      </div>
      <div className="sticky bottom-4 z-20 flex gap-3 rounded-2xl bg-white/80 p-3 backdrop-blur">
        <button onClick={() => addItem(product)} className="rounded-[14px] border px-4 py-3">Add to cart</button>
        <button onClick={buyNow} className="rounded-[14px] bg-violet-700 px-4 py-3 text-white">Buy with Razorpay</button>
      </div>
    </div>
  );
}
