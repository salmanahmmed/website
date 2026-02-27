import { categories } from '@/lib/mock-data';

export default function CategoriesPage() {
  return <div className="glass rounded-2xl p-4"><h1 className="text-2xl font-bold">Categories</h1><input placeholder="New category" className="mt-3 rounded-xl border p-2" /><ul className="mt-3 space-y-2">{categories.map((c) => <li key={c} className="rounded-xl bg-white/70 p-2">{c}</li>)}</ul></div>;
}
