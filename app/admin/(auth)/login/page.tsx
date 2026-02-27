'use client';

import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const router = useRouter();
  return (
    <form className="glass mx-auto mt-10 max-w-md space-y-4 rounded-2xl p-6" onSubmit={(e) => { e.preventDefault(); toast.success('Logged in'); router.push('/admin/products'); }}>
      <h1 className="text-2xl font-bold">Admin Login</h1>
      <input type="email" required placeholder="admin@store.com" className="w-full rounded-xl border p-3" />
      <input type="password" required placeholder="Password" className="w-full rounded-xl border p-3" />
      <button className="w-full rounded-[14px] bg-violet-700 py-3 text-white">Login</button>
    </form>
  );
}
