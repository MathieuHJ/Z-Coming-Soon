import Link from 'next/link';

const nav = [
  { href: '/platform', label: 'Platform' },
  { href: '/products', label: 'Products' },
  { href: '/build', label: 'Build' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-row">
        <Link href="/" className="brand-mark" aria-label="Z Protocol home">
          <img src="/assets/logo-white.svg" alt="Z" />
        </Link>

        <nav className="main-nav" aria-label="Primary navigation">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="button button-ghost" href="/platform#how-it-works">
            How it works
          </Link>
          <Link className="button button-primary" href="/#waitlist">
            Join waitlist
          </Link>
        </div>
      </div>
    </header>
  );
}
