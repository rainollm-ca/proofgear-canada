import Link from 'next/link';
import { AMAZON_DISCLOSURE } from '@/lib/site';

const links = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/affiliate-disclosure', label: 'Disclosure' },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-7xl px-5 py-12 text-sm text-stone-600">
      <div className="border-t border-stone-200 pt-8">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link className="underline-offset-4 hover:text-stone-950 hover:underline" href={link.href} key={link.href}>{link.label}</Link>
          ))}
        </nav>
        <p className="mt-6 text-stone-800">{AMAZON_DISCLOSURE}</p>
        <p className="mt-2">ProofGear Canada is an independent review project. No fake hands-on testing.</p>
      </div>
    </footer>
  );
}
