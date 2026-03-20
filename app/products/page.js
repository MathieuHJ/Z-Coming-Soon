import Link from 'next/link';
import { AmbientTiles } from '../../components/ambient-tiles';

const products = [
  ['Z Trade', 'Private DEX execution for routing swaps without exposing strategy.'],
  ['Z Lend', 'Private lending and borrowing rails for credit, leverage, and treasury management.'],
  ['USDZ', 'A private stable asset for collateral, treasury operations, and settlement.'],
  ['Z Stake', 'stZEC and stZ rails for productive balance sheets and validator alignment.'],
  ['Z Pay', 'Private payments for payroll, vendor flows, treasury actions, and agent settlement.'],
  ['Z Bridge', 'Interoperability rails for moving value across environments without collapsing privacy.'],
];

const workflows = [
  'Trading agents can source quotes, route privately, and rebalance between stable and volatile inventory.',
  'Yield agents can move through lending, stable collateral, and staking without exposing a public playbook.',
  'Payment agents can disburse, settle, and maintain cleaner wallet hygiene for recurring flows.',
];

export default function ProductsPage() {
  return (
    <main className="page-main">
      <section className="page-hero section">
        <div className="container page-hero-inner" data-reveal>
          <AmbientTiles count={48} />
          <p className="eyebrow">Products</p>
          <h1>One stack. Multiple rails. Agent-native by design.</h1>
          <p>
            Z hosts a suite of privacy-preserving financial primitives so agents can trade, lend,
            borrow, pay, access stable liquidity, and build custom workflows in one place.
          </p>
        </div>
      </section>

      <section className="section page-section">
        <div className="container product-grid" data-reveal>
          {products.map(([title, text]) => (
            <article key={title} className="product-card panel-soft">
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section page-section">
        <div className="container workflow-band panel-soft" data-reveal>
          <div>
            <p className="eyebrow">Agent workflows</p>
            <h2>Products matter more when they coordinate.</h2>
          </div>
          <div className="workflow-list">
            {workflows.map((item, index) => (
              <div key={item} className="workflow-item">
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
            <h2>See the developer workflow.</h2>
            <p>
              The product surface becomes useful when builders can integrate it through docs, MCPs,
              skills, and bounded execution patterns.
            </p>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href="/build">
              Open build page
            </Link>
            <Link className="button button-ghost" href="/platform">
              Platform overview
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
