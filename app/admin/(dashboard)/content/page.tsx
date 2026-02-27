export default function ContentPage() {
  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-4"><h1 className="text-2xl font-bold">Homepage content</h1><input className="mt-3 w-full rounded-xl border p-2" defaultValue="Run your ecommerce brand without hiring a developer." /><textarea className="mt-3 h-24 w-full rounded-xl border p-2" placeholder="FAQ content" /></div>
      <div className="glass rounded-2xl p-4"><h2 className="font-semibold">Testimonials</h2><textarea className="mt-3 h-24 w-full rounded-xl border p-2" placeholder="Add customer quotes" /></div>
      <div className="glass rounded-2xl p-4"><h2 className="font-semibold">Homepage banners</h2><input className="mt-3 w-full rounded-xl border p-2" placeholder="Banner title" /></div>
    </div>
  );
}
