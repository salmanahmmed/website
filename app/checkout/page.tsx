'use client';

import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const router = useRouter();

  return (
    <form className="glass mx-auto max-w-2xl space-y-4 rounded-2xl p-6" onSubmit={(e) => { e.preventDefault(); router.push('/order-success'); }}>
      <h1 className="text-3xl font-bold">Checkout</h1>
      <div className="grid gap-3 md:grid-cols-2">
        <input required placeholder="Full name" className="rounded-xl border p-3" />
        <input required placeholder="Phone (+91)" className="rounded-xl border p-3" />
      </div>
      <input required placeholder="Address line" className="w-full rounded-xl border p-3" />
      <div className="grid gap-3 md:grid-cols-3">
        <input required placeholder="City" className="rounded-xl border p-3" />
        <input required placeholder="State" className="rounded-xl border p-3" />
        <input required placeholder="PIN code" className="rounded-xl border p-3" />
      </div>
      <button className="rounded-[14px] bg-violet-700 px-4 py-3 text-white">Place order</button>
    </form>
  );
}
