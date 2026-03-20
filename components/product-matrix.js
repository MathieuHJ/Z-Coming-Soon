'use client';

import { useMemo, useState } from 'react';

const products = ['Z Trade', 'Z Lend', 'USDZ', 'Z Stake', 'Z Pay', 'Z Bridge'];

const rows = [
  {
    name: 'Trading Agent',
    copy: 'Execute private swaps, manage exposure, and route capital without leaking strategy.',
    cells: {
      'Z Trade': 'Execute anonymous swaps with intent kept private.',
      USDZ: 'Hold a private stable asset for quotes and settlement.',
      'Z Bridge': 'Move inventory across rails when liquidity demands it.',
    },
  },
  {
    name: 'Yield Agent',
    copy: 'Lend, borrow, rebalance, and compound from one private operating environment.',
    cells: {
      'Z Lend': 'Open, adjust, and unwind private credit positions.',
      USDZ: 'Keep stable collateral and working capital inside the stack.',
      'Z Stake': 'Shift idle balance into productive staking positions.',
    },
  },
  {
    name: 'Payment Agent',
    copy: 'Handle payroll, treasury disbursements, and programmatic payouts privately.',
    cells: {
      'Z Pay': 'Send privately in ShieldedPool with cleaner wallet hygiene.',
      USDZ: 'Use a private stablecoin for operating payments.',
      'Z Bridge': 'Settle across environments without exposing counterparties.',
    },
  },
  {
    name: 'Custom Agent',
    copy: 'Plug your own agent into private rails, bounded permissions, and composable products.',
    cells: {
      'Z Trade': 'Private execution for custom strategies.',
      'Z Lend': 'Private leverage, credit, and cash management.',
      'Z Pay': 'Private actions for operational agent workflows.',
      'Z Bridge': 'Interconnect external systems and chains.',
    },
  },
];

export function ProductMatrix() {
  const initial = useMemo(() => ({
    row: rows[0].name,
    product: 'Z Trade',
    desc: rows[0].cells['Z Trade'],
  }), []);
  const [active, setActive] = useState(initial);

  return (
    <section className="section matrix-section" id="products-preview">
      <div className="container" data-reveal>
        <div className="section-intro split">
          <div>
            <p className="eyebrow">What agents can do on Z</p>
            <h2>Trade. Lend. Pay. Mint. Stake. Build.</h2>
          </div>
          <p>
            The point is not one product. It is a shared operating surface where agents can move
            capital, settle actions, and preserve intent across the full stack.
          </p>
        </div>

        <div className="matrix-layout">
          <div className="matrix-card">
            <div className="matrix-head matrix-row">
              <span>Agent</span>
              <div className="matrix-products">
                {products.map((product) => (
                  <span key={product}>{product}</span>
                ))}
              </div>
            </div>

            {rows.map((row) => (
              <div key={row.name} className="matrix-row matrix-body-row">
                <div className="matrix-agent">
                  <strong>{row.name}</strong>
                  <p>{row.copy}</p>
                </div>
                <div className="matrix-products matrix-cells">
                  {products.map((product) => {
                    const desc = row.cells[product];
                    const enabled = Boolean(desc);
                    const isActive = active.row === row.name && active.product === product;
                    return (
                      <button
                        key={product}
                        type="button"
                        className={`matrix-cell${enabled ? ' is-on' : ''}${isActive ? ' is-active' : ''}`}
                        onMouseEnter={() => enabled && setActive({ row: row.name, product, desc })}
                        onFocus={() => enabled && setActive({ row: row.name, product, desc })}
                      >
                        <span />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <aside className="matrix-detail panel-soft">
            <p className="detail-kicker">Active route</p>
            <h3>
              {active.row} <span>→</span> {active.product}
            </h3>
            <p>{active.desc}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
