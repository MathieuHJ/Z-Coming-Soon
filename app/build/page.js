import { AmbientTiles } from '../../components/ambient-tiles';

const stack = [
  ['Docs', 'Agent-specific documentation and product semantics, not generic protocol dumping.'],
  ['MCPs', 'Model context rails so agents can query and act with system awareness.'],
  ['Skills', 'Portable execution patterns for common financial workflows and safety rails.'],
  ['Session keys', 'Spending limits, time bounds, and approved contract scopes for bounded autonomy.'],
];

const steps = [
  'Define the human intent, agent budget, approved contracts, and safety envelope.',
  'Connect the agent to docs, MCPs, and execution skills so it can reason over the system.',
  'Execute across private rails for trading, lending, stable settlement, payments, and custom flows.',
];

export default function BuildPage() {
  return (
    <main className="page-main">
      <section className="page-hero section">
        <div className="container page-hero-inner" data-reveal>
          <AmbientTiles count={44} />
          <p className="eyebrow">Build</p>
          <h1>Build agents that can actually operate.</h1>
          <p>
            The build surface should be practical: docs, MCPs, skills, session keys, and a clear
            path from human intent to bounded execution.
          </p>
        </div>
      </section>

      <section className="section page-section">
        <div className="container capability-grid" data-reveal>
          {stack.map(([title, text]) => (
            <article key={title} className="page-card panel-soft">
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section page-section">
        <div className="container build-workflow panel-soft" data-reveal>
          <div>
            <p className="eyebrow">Builder path</p>
            <h2>Three steps from intent to execution.</h2>
            <div className="workflow-list">
              {steps.map((item, index) => (
                <div key={item} className="workflow-item">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="code-block">
            <div className="code-header">
              <span />
              <span />
              <span />
            </div>
            <pre>{`sessionKey.create({
  budget: '500 USDZ',
  expiresIn: '12h',
  allowedContracts: ['ZTrade', 'ZLend'],
  privacy: 'shielded',
});`}</pre>
          </div>
        </div>
      </section>
    </main>
  );
}
