import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/40 bg-white/40">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3 text-sm">
        <div>
          <p className="font-semibold">IndieKart India</p>
          <p className="mt-2 text-slate-600">Built for solo founders to run ecommerce without code stress.</p>
        </div>
        <div className="space-y-2">
          <Link href="/privacy">Privacy Policy</Link><br />
          <Link href="/terms">Terms & Conditions</Link>
        </div>
        <p className="text-slate-600">support@indiekart.in</p>
      </div>
    </footer>
  );
}
