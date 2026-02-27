import Link from 'next/link';

const links = [
  ['Products', '/admin/products'],
  ['Orders', '/admin/orders'],
  ['Categories', '/admin/categories'],
  ['Content', '/admin/content'],
  ['Coupons', '/admin/coupons'],
  ['Newsletter', '/admin/newsletter'],
  ['SEO', '/admin/seo'],
  ['Blog', '/admin/blog'],
  ['Settings', '/admin/settings']
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside className="glass h-fit rounded-2xl p-4">
        <p className="mb-3 font-semibold">Dashboard</p>
        <nav className="space-y-2 text-sm">
          {links.map(([label, href]) => <Link key={href} href={href} className="block rounded-xl px-2 py-2 hover:bg-white/80">{label}</Link>)}
        </nav>
      </aside>
      <section>{children}</section>
    </div>
  );
}
