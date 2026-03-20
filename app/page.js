import Link from 'next/link';
import { HeroEye } from '../components/hero-eye';
import { FingerprintStory } from '../components/fingerprint-story';
import { ProductMatrix } from '../components/product-matrix';
import { NetworkFlow } from '../components/network-flow';
import { AmbientTiles } from '../components/ambient-tiles';
import { TraceReveal } from '../components/trace-reveal';

const principles = [
  {
    title: 'Bounded permissions',
    text: 'Session keys, spending limits, time bounds, and approved contracts let humans define the operating envelope and agents stay inside it.',
  },
  {
    title: 'Private execution',
    text: 'Shielded execution and stealth wallet hygiene preserve strategy, relationships, and behavior while still enabling real financial activity.',
  },
  {
    title: 'Integrated rails',
    text: 'Trading, lending, stablecoins, staking, payments, and bridging share the same architecture so agents can coordinate instead of stitching together loose tools.',
  },
];

const interests = ['Builder', 'Validator', 'Researcher', 'Partner'];

export default function HomePage() {
  return (
    <main>
      <HeroEye />

      <TraceReveal />

      <FingerprintStory />

      <ProductMatrix />

      <section className="section architecture-section" id="why-z">
        <div className="container" data-reveal>
          <div className="section-intro split">
            <div>
              <p className="eyebrow">Why Z is structurally different</p>
              <h2>Not another app. An operating layer.</h2>
            </div>
            <p>
              The permanent site should make the stack legible. Z is not just private finance. It
              is a protocol surface where autonomous agents can execute, coordinate, and preserve
              intent.
            </p>
          </div>

          <div className="principle-grid">
            {principles.map((item, index) => (
              <article key={item.title} className="principle-card panel-soft">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <NetworkFlow />

      <section className="section build-preview-section">
        <div className="container build-preview-card panel-soft" data-reveal>
          <div className="build-preview-media">
            <AmbientTiles count={34} className="build-preview-tiles" />
            <img src="/assets/cta-bg.png" alt="Portrait detail" />
          </div>
          <div className="build-preview-copy">
            <p className="eyebrow">Build on Z</p>
            <h2>Build agents that can actually operate.</h2>
            <p>
              Start with docs, MCPs, and skills. Add session keys and bounded execution. Plug into
              shared rails for trading, lending, payments, and stable settlement.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/build">
                Open builder page
              </Link>
              <Link className="button button-ghost" href="/products">
                Explore products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section waitlist-section" id="waitlist">
        <div className="container waitlist-grid" data-reveal>
          <div className="waitlist-copy-block">
            <p className="waitlist-kicker">Join the Zcosystem</p>
            <h2>Stay informed</h2>
            <p>
              Low volume, high signal updates on protocol development, ecosystem launches, and
              early access for builders and partners.
            </p>
          </div>

          <form className="waitlist-form-shell panel-soft">
            <label htmlFor="email">Email address</label>
            <input id="email" type="email" placeholder="you@example.com" />

            <p className="interest-label">I&apos;m interested as a... (Optional)</p>
            <div className="interest-pills">
              {interests.map((item) => (
                <button key={item} type="button" className="interest-pill">
                  {item}
                </button>
              ))}
            </div>

            <button type="submit" className="button button-primary waitlist-submit">
              Join waitlist
            </button>
            <p className="form-note">We respect your privacy. No spam, ever.</p>
          </form>
        </div>
      </section>
    </main>
  );
}
