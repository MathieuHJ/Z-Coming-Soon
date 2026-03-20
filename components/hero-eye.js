'use client';

import { useEffect, useMemo, useRef } from 'react';

const COLS = 25;
const ROWS = 13;
const CELL = 28;
const GAP = 6;
const MAX_EYE_SHIFT_X = 0.17;
const MAX_EYE_SHIFT_Y = 0.11;
const MAX_LOOK_X = 0.34;
const MAX_LOOK_Y = 0.2;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function buildTiles() {
  const tiles = [];

  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      tiles.push({
        id: `${col}-${row}`,
        row,
        col,
        nx: ((col + 0.5) / COLS) * 3.24 - 1.62,
        ny: ((row + 0.5) / ROWS) * 2.44 - 1.22,
      });
    }
  }

  return tiles;
}

function paintTile(tile, eyeOffset, lookOffset) {
  const x = tile.nx - eyeOffset.x;
  const y = tile.ny - eyeOffset.y;

  const outer = (x * x) / 1.46 + (y * y) / 0.46;
  const lid = (x * x) / 1.08 + (y * y) / 0.28;
  const tail = Math.abs(y) < 0.1 && Math.abs(x) > 1.05 && Math.abs(x) < 1.38;
  const halo = (x * x) / 1.62 + (y * y) / 0.58;

  const irisX = clamp(lookOffset.x * 0.34, -0.34, 0.34);
  const irisY = clamp(lookOffset.y * 0.2, -0.2, 0.2);
  const iris = ((x - irisX) * (x - irisX)) / 0.2 + ((y - irisY) * (y - irisY)) / 0.58;
  const irisCore = ((x - irisX) * (x - irisX)) / 0.12 + ((y - irisY) * (y - irisY)) / 0.38;
  const irisShadow =
    ((x - (irisX + 0.04)) * (x - (irisX + 0.04))) / 0.24 +
    ((y - (irisY - 0.02)) * (y - (irisY - 0.02))) / 0.74;
  const glint = Math.hypot(x - (irisX - 0.27), y - (irisY - 0.13));

  if (glint < 0.12) return { color: '#f4f1ea', opacity: 1 };
  if (irisCore < 0.82) return { color: '#141414', opacity: 1 };
  if (iris < 1.18) return { color: irisShadow < 1.02 ? '#1c1c1c' : '#242424', opacity: 1 };

  if (outer < 1.06 || tail) {
    if (outer > 0.86 || tail) return { color: '#efede7', opacity: 0.98 };
    if (lid < 0.92) return { color: '#d8d6cf', opacity: 0.96 };
    return { color: '#bdbcb7', opacity: 0.94 };
  }

  if (halo < 1.12) return { color: '#181818', opacity: 0.92 };
  if (halo < 1.24) return { color: '#111111', opacity: 0.38 };
  return { color: '#111111', opacity: 0 };
}

export function HeroEye() {
  const heroRef = useRef(null);
  const eyeFieldRef = useRef(null);
  const tiles = useMemo(() => buildTiles(), []);

  useEffect(() => {
    const hero = heroRef.current;
    const eyeField = eyeFieldRef.current;
    if (!hero || !eyeField) return undefined;

    const tileEls = [...eyeField.querySelectorAll('[data-eye-tile]')];
    const canHover = window.matchMedia('(pointer:fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const state = {
      eyeX: 0,
      eyeY: 0,
      targetEyeX: 0,
      targetEyeY: 0,
      lookX: 0,
      lookY: 0,
      targetLookX: 0,
      targetLookY: 0,
    };

    const updateTiles = () => {
      tileEls.forEach((tileEl, index) => {
        const tone = paintTile(
          tiles[index],
          { x: state.eyeX, y: state.eyeY },
          { x: state.lookX, y: state.lookY }
        );
        tileEl.style.backgroundColor = tone.color;
        tileEl.style.opacity = `${tone.opacity}`;
      });
    };

    updateTiles();
    if (!canHover || prefersReduced) return undefined;

    let frame = 0;
    const tick = () => {
      state.eyeX += (state.targetEyeX - state.eyeX) * 0.08;
      state.eyeY += (state.targetEyeY - state.eyeY) * 0.08;
      state.lookX += (state.targetLookX - state.lookX) * 0.13;
      state.lookY += (state.targetLookY - state.lookY) * 0.13;

      updateTiles();
      frame = window.requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      const rect = hero.getBoundingClientRect();
      const eyeRect = eyeField.getBoundingClientRect();
      const heroNX = ((event.clientX - (rect.left + rect.width * 0.66)) / rect.width) * 2;
      const heroNY = ((event.clientY - (rect.top + rect.height * 0.5)) / rect.height) * 2;
      state.targetEyeX = clamp(heroNX * MAX_EYE_SHIFT_X, -MAX_EYE_SHIFT_X, MAX_EYE_SHIFT_X);
      state.targetEyeY = clamp(heroNY * MAX_EYE_SHIFT_Y, -MAX_EYE_SHIFT_Y, MAX_EYE_SHIFT_Y);

      const eyeNX = (event.clientX - (eyeRect.left + eyeRect.width / 2)) / (eyeRect.width / 2 || 1);
      const eyeNY = (event.clientY - (eyeRect.top + eyeRect.height / 2)) / (eyeRect.height / 2 || 1);
      state.targetLookX = clamp(eyeNX * MAX_LOOK_X, -MAX_LOOK_X, MAX_LOOK_X);
      state.targetLookY = clamp(eyeNY * MAX_LOOK_Y, -MAX_LOOK_Y, MAX_LOOK_Y);
    };

    const onLeave = () => {
      state.targetEyeX = 0;
      state.targetEyeY = 0;
      state.targetLookX = 0;
      state.targetLookY = 0;
    };

    frame = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [tiles]);

  return (
    <section className="hero section hero-v2" ref={heroRef}>
      <div className="container hero-grid hero-grid--figma" data-reveal>
        <div className="hero-copy hero-copy--figma">
          <div className="hero-badge" aria-label="Protocol highlights">
            <span>Powered by ZEC</span>
            <span className="hero-badge-dot" />
            <span>EVM-compatible</span>
            <span className="hero-badge-dot" />
            <span>Satoshi Plus consensus</span>
          </div>

          <h1>
            <span>{'Infrastructure\u00a0for'}</span>
            <span>autonomous</span>
            <span className="hero-emphasis">finance</span>
          </h1>

          <p className="hero-subtext hero-subtext--figma">
            Z gives AI agents bounded permissions, private execution, and integrated financial
            rails to trade, lend, pay, stake, and coordinate onchain.
          </p>
        </div>

        <div className="hero-visual hero-visual--figma" aria-hidden="true">
          <div className="eye-stage">
            <div className="eye-aura eye-aura--figma" />
            <div
              className="pixel-eye-grid pixel-eye-grid--figma"
              ref={eyeFieldRef}
              style={{
                '--eye-cols': COLS,
                '--eye-rows': ROWS,
                '--eye-cell': `${CELL}px`,
                '--eye-gap': `${GAP}px`,
              }}
            >
              {tiles.map((tile) => (
                <span
                  key={tile.id}
                  className="eye-tile eye-tile--figma"
                  data-eye-tile
                  style={{ gridColumn: tile.col + 1, gridRow: tile.row + 1 }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="hero-scroll-figma" aria-hidden="true">
          <div className="hero-scroll-mouse">
            <span />
          </div>
          <p>Scroll down</p>
        </div>
      </div>
    </section>
  );
}
