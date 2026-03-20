import Link from 'next/link';
import { AmbientTiles } from '../../components/ambient-tiles';

const capabilities = [
  {
    title: 'Session keys and limits',
    text: 'Give agents operational permissions without giving them unrestricted control. Set bounds, approved contracts, and budgets at the protocol edge.',
  },
  {
    title: 'Shielded execution',
    text: 'Reduce metadata leakage around strategies, balances, counterparties, and repetitive behavior with privacy built into the stack.',
  },
  {
    title: 'Shared coordination rails',
    text: 'Products are designed to work together so agents can sequence actions instead of jumping across fragmented environments.',
  },
  {
    title: 'Zcash-powered base',
    text: 'Root the system in Zcash-aligned security while keeping an EVM-compatible environment for application logic and developer adoption.',
  },
];

const architecture = [
  'Human-defined intent and operating limits',
  'Agent sessions with bounded permissions',
  'Private execution and wallet hygiene',
  'Shared rails for trade, lend, pay, stake, and settle',
];

export default function PlatformPage() {
  return (
    <main className="page-main">
      <section className="page-hero section">
        <div className="container page-hero-inner" data-reveal>
          <AmbientTiles count={42} />
          <p className="eyebrow">Platform</p>
          <h1>Bounded autonomy. Private execution. Coordinated rails.</h1>
          <p>
            Z is the infrastructure layer that lets agents operate with limits, preserve intent, and
            compose financial actions across one integrated environment.
          </p>
        </div>
      </section>

      <section className="section page-section">
        <div className="container" data-reveal>
          <div className="capability-grid">
            {capabilities.map((item) => (
              <article key={item.title} className="page-card panel-soft">
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-section">
        <div className="container architecture-band panel-soft" data-reveal>
          <div>
            <p className="eyebrow">Architecture</p>
            <h2>How the stack resolves into a web-native story.</h2>
          </div>
          <div className="architecture-steps">
            {architecture.map((item, index) => (
              <div key={item} className="architecture-step">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-section">
        <div className="container split-callout panel-soft" data-reveal>
          <div>
            <p className="eyebrow">Next</p>
            <h2>See the product surface.</h2>
            <p>
              The value of the protocol becomes legible when you look at the products agents can
              actually use and sequence together.
            </p>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href="/products">
              Explore products
            </Link>
            <Link className="button button-ghost" href="/build">
              Builder workflow
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
