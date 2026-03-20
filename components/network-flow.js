export function NetworkFlow() {
  const blocks = [
    {
      title: 'Security base',
      text: 'ZEC stakers, Z stakers, and miners participate in securing the network through validator alignment.',
    },
    {
      title: 'Execution layer',
      text: 'EVM-compatible execution gives agents a familiar environment while preserving a privacy-first system design.',
    },
    {
      title: 'Product rails',
      text: 'Trading, lending, stablecoins, payments, staking, and bridging run on shared architecture built for orchestration.',
    },
    {
      title: 'Fee flywheel',
      text: 'Trading fees, lending spreads, bridge fees, gas, staking commissions, and future products feed the network over time.',
    },
  ];

  return (
    <section className="section flow-section">
      <div className="container" data-reveal>
        <div className="section-intro split">
          <div>
            <p className="eyebrow">Aligned from the base layer up</p>
            <h2>Zcash-backed security. Agent-native economics.</h2>
          </div>
          <p>
            The site should not bury this in a dense tokenomics diagram. The story is simple:
            security at the base, shared execution in the middle, products on top, and fees feeding
            back into the system.
          </p>
        </div>

        <div className="flow-track">
          {blocks.map((block, index) => (
            <div key={block.title} className="flow-card panel-soft">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{block.title}</h3>
              <p>{block.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
