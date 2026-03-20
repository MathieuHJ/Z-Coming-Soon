'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const lines = [
  'Humans Leave Traces.',
  'Agents Leave Profiles.',
  'Z Leaves Shadows.',
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function buildTiles() {
  const pick = (seed) => {
    const value = Math.sin(seed * 127.1) * 43758.5453123;
    return value - Math.floor(value);
  };

  const rows = 11;
  const cols = 7;
  const tiles = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const index = row * cols + col;
      const centerX = Math.abs(col - (cols - 1) / 2) / ((cols - 1) / 2);
      const centerY = Math.abs(row - (rows - 1) / 2) / ((rows - 1) / 2);
      const density = 1 - (centerX * 0.62 + centerY * 0.38) / 1.1;
      const edgeBias = Math.max(centerX, centerY);
      const edgePrune = edgeBias > 0.82 && pick(index + 21.3) > density * 0.78;
      const cornerPrune = centerX > 0.7 && centerY > 0.74 && pick(index + 31.1) > 0.28;

      if (edgePrune || cornerPrune) {
        continue;
      }

      let src = '/assets/blur-tile.svg';

      if (index % 13 === 0) {
        src = '/assets/blur-tile-yellow.svg';
      } else if ((index + row) % 7 === 0) {
        src = '/assets/blur-tile-green.svg';
      }

      tiles.push({
        id: `${col}-${row}`,
        col,
        row,
        src,
        delay: 0.34 + row * 0.045 + pick(index + 10.2) * 0.16,
        strength: 0.58 + pick(index + 13.7) * 0.34,
        density,
      });
    }
  }

  return tiles;
}

function RevealLine({ text, progress, index }) {
  const start = index * 0.22;
  const width = clamp((progress - start) / 0.3, 0, 1);

  return (
    <p className="trace-line" aria-label={text}>
      <span className="trace-line-base">{text}</span>
      <span className="trace-line-fill" style={{ clipPath: `inset(0 ${(1 - width) * 100}% 0 0)` }}>
        {text}
      </span>
    </p>
  );
}

export function TraceReveal() {
  const sectionRef = useRef(null);
  const shellRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [cursor, setCursor] = useState(null);
  const tiles = useMemo(() => buildTiles(), []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const node = sectionRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight;
      const next = clamp((viewport * 0.8 - rect.top) / (rect.height * 0.74), 0, 1);
      setProgress(next);
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  const fillProgress = clamp(progress / 0.42, 0, 1);
  const tileProgress = clamp((progress - 0.26) / 0.34, 0, 1);
  const blurProgress = clamp((progress - 0.62) / 0.24, 0, 1);
  const coverProgress = clamp((progress - 0.78) / 0.16, 0, 1);
  const fingerprintOpacity = 1 - clamp((progress - 0.34) / 0.5, 0, 1) * 0.96;

  const handlePointerMove = (event) => {
    const node = shellRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
    setCursor({ x, y });
  };

  const handlePointerLeave = () => {
    setCursor(null);
  };

  return (
    <section className="section trace-reveal-section" id="thesis" ref={sectionRef}>
      <div className="container trace-reveal-layout">
        <div className="trace-visual-stick" data-reveal>
          <div className="trace-visual-panel">
            <div className="trace-aura" />

            <div
              className="trace-fingerprint-shell"
              ref={shellRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <div
                className="trace-fingerprint-mask trace-fingerprint-base"
                style={{ opacity: 0.9 * fingerprintOpacity }}
              />
              <div
                className="trace-fingerprint-mask trace-fingerprint-fill"
                style={{
                  clipPath: `inset(${(1 - fillProgress) * 100}% 0 0 0)`,
                  opacity: fingerprintOpacity,
                }}
              />

              <div
                className="trace-fingerprint-soften"
                style={{ opacity: (blurProgress * 0.62 + coverProgress * 0.34) * fingerprintOpacity }}
              />

              <div className="trace-tiles-grid" aria-hidden="true">
                {tiles.map((tile) => {
                  const tileCenterX = (tile.col + 0.5) / 7;
                  const tileCenterY = (tile.row + 0.5) / 11;
                  const distance = cursor
                    ? Math.hypot(tileCenterX - cursor.x, tileCenterY - cursor.y)
                    : 1;
                  const hoverBand = clamp(1 - distance / 0.24, 0, 1);
                  const hoverFade = cursor ? hoverBand * (0.26 + tile.strength * 0.28) : 0;
                  const revealOpacity =
                    clamp((tileProgress - tile.delay) * 2.8, 0, 1) * (0.72 + tile.strength * 0.28);
                  const tileOpacity = (revealOpacity * (1 - coverProgress) + coverProgress) * (1 - hoverFade);

                  return (
                    <span
                      key={tile.id}
                      className={`trace-tile ${
                        tile.src.includes('yellow')
                          ? 'trace-tile-yellow'
                          : tile.src.includes('green')
                            ? 'trace-tile-green'
                            : 'trace-tile-neutral'
                      }`}
                      style={{
                        opacity: tileOpacity,
                        gridColumn: tile.col + 1,
                        gridRow: tile.row + 1,
                      }}
                    >
                      <img src={tile.src} alt="" className="trace-tile-image" />
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="trace-copy" data-reveal>
          <div className="trace-copy-inner">
            {lines.map((line, index) => (
              <RevealLine key={line} text={line} index={index} progress={progress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
