'use client';

import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { directions } from '../../lib/links';
const pages = [
  ['/parking-rates/', 'Rates'],
  ['/monthly-parking/', 'Monthly parking'],
  ['/location/', 'Location'],
  ['/contact/', 'Contact'],
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="/" className="brand"><img src="/brand/logo.svg" width="184" height="56" alt="Superior Parking home" /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {pages.map(([href, text]) => <a key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{text}</a>)}
        </nav>
        <a href={directions} className="button header-action">Get directions <ArrowUpRight size={17} aria-hidden="true" /></a>
        <details className="mobile-nav" onKeyDown={(event) => {
          if (event.key === 'Escape' && event.currentTarget.open) {
            event.currentTarget.open = false;
            event.currentTarget.querySelector('summary')?.focus();
          }
        }}>
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {pages.map(([href, text]) => <a key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{text}</a>)}
          </nav>
        </details>
      </div>
    </header>
  );
}
