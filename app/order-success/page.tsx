import Link from 'next/link';

export default function OrderSuccessPage() {
  return (
    <div className="glass mx-auto max-w-xl rounded-3xl p-8 text-center">
      <h1 className="text-3xl font-bold">Order placed successfully 🎉</h1>
      <p className="mt-3 text-slate-600">We have sent your confirmation email and payment receipt.</p>
      <Link href="/shop" className="mt-5 inline-block rounded-[14px] bg-violet-700 px-4 py-2 text-white">Continue shopping</Link>
    </div>
  );
}
