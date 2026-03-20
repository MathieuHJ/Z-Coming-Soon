import Link from 'next/link';

const resources = [
  ['Platform', '/platform'],
  ['Products', '/products'],
  ['Build', '/build'],
  ['Litepaper', '/build'],
];

const socials = [
  ['X', '/assets/icon-x.svg'],
  ['Discord', '/assets/icon-discord.svg'],
  ['Telegram', '/assets/icon-telegram.svg'],
  ['LinkedIn', '/assets/icon-linkedin.svg'],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/assets/logo-white.svg" alt="Z" className="footer-logo" />
          <p>
            Z is the financial operating layer for autonomous agents: bounded permissions,
            private execution, and integrated rails for agents and their humans.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            {resources.map(([label, href]) => (
              <Link key={label} href={href}>
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3>Community</h3>
          <div className="footer-socials">
            {socials.map(([label, icon]) => (
              <a key={label} href="#" aria-label={label} className="social-chip">
                <img src={icon} alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Z Protocol. All rights reserved.</p>
        <div className="footer-meta">
          <a href="#">Security</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
