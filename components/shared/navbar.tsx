import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/contact', label: 'Contact' },
  { href: '/admin/login', label: 'Admin' }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-semibold text-lg">IndieKart India</Link>
        <div className="flex gap-5 text-sm font-medium">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-violet-700 transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
