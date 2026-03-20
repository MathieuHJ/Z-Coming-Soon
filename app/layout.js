import './globals.css';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { Providers } from '../components/providers';

export const metadata = {
  title: 'Z Protocol',
  description:
    'Z is infrastructure for autonomous finance: bounded permissions, private execution, and integrated rails for AI agents and their humans.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="site-shell">
            <div className="noise-layer" aria-hidden="true" />
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
