'use client';

import { useMemo } from 'react';

export function AmbientTiles({ count = 56, className = '' }) {
  const tiles = useMemo(() => {
    const pick = (seed) => {
      const value = Math.sin(seed * 127.1) * 43758.5453123;
      return value - Math.floor(value);
    };

    return Array.from({ length: count }, (_, index) => {
      const px = pick(index + count * 0.31);
      const py = pick(index + count * 0.73);
      const ps = pick(index + count * 1.11);
      const po = pick(index + count * 1.51);
      const pd = pick(index + count * 1.91);

      return {
        id: index,
        x: Number((px * 100).toFixed(4)),
        y: Number((py * 100).toFixed(4)),
        size: Number((10 + ps * 18).toFixed(4)),
        opacity: Number((0.08 + po * 0.18).toFixed(6)),
        tone: index % 8 === 0 ? 'gold' : index % 5 === 0 ? 'mint' : 'neutral',
        delay: Number((pd * 2.6).toFixed(6)),
      };
    });
  }, [count]);

  return (
    <div className={`ambient-tiles ${className}`.trim()} aria-hidden="true">
      {tiles.map((tile) => (
        <span
          key={tile.id}
          className={`ambient-tile tone-${tile.tone}`}
          style={{
            left: `${tile.x}%`,
            top: `${tile.y}%`,
            width: `${tile.size}px`,
            height: `${tile.size}px`,
            opacity: tile.opacity,
            animationDelay: `${tile.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
