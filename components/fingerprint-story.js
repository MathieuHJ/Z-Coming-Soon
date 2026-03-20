'use client';

import { useEffect, useMemo, useState } from 'react';

const steps = [
  {
    id: '01',
    title: 'Tooling',
    body:
      'Agents need custom docs, MCPs, skills, and session keys with spending limits, time bounds, and approved contracts. Humans set the rules. Agents execute within them.',
  },
  {
    id: '02',
    title: 'Privacy',
    body:
      'Humans leave traces onchain. Agents leave profiles. Z leaves shadows. Shielded execution and stealth wallet hygiene preserve intent while unlocking usable DeFi.',
  },
  {
    id: '03',
    title: 'Coordination',
    body:
      'Private trading, lending, stablecoins, payments, and more plug into one integrated architecture designed for agent orchestration.',
  },
];

export function FingerprintStory() {
  const [active, setActive] = useState(0);
  const ids = useMemo(() => steps.map((step) => `fingerprint-step-${step.id}`), []);

  useEffect(() => {
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = ids.indexOf(entry.target.id);
            if (index >= 0) setActive(index);
          }
        });
      },
      { threshold: 0.55 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [ids]);

  return (
    <section className="section fingerprint-section" id="how-it-works">
      <div className="container" data-reveal>
        <div className="section-intro narrow">
          <p className="eyebrow">How it works</p>
          <h2>Agents have needs only Z can satisfy.</h2>
          <p>
            The platform combines bounded autonomy, privacy-preserving execution, and shared
            financial rails into one agent-native stack.
          </p>
        </div>

        <div className="fingerprint-layout">
          <div className="fingerprint-visual-stick">
            <div className={`fingerprint-stage stage-${active}`}>
              <MinimalFingerprint active={active === 0} />
              <DetailedFingerprint active={active === 1} />
              <PixelFingerprint active={active === 2} />
            </div>
          </div>

          <div className="fingerprint-steps">
            {steps.map((step, index) => (
              <article
                key={step.id}
                id={`fingerprint-step-${step.id}`}
                className={`fingerprint-step${index === active ? ' is-active' : ''}`}
              >
                <div className="step-index">{step.id}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MinimalFingerprint({ active }) {
  return (
    <svg className={`fingerprint-layer${active ? ' is-active' : ''}`} viewBox="0 0 320 320" fill="none">
      <path d="M160 52C110 52 72 90 72 140v52" />
      <path d="M160 82c-34 0-60 26-60 58v70" />
      <path d="M160 112c-18 0-32 14-32 30v86" />
      <path d="M160 52c50 0 88 38 88 88v52" />
      <path d="M160 82c34 0 60 26 60 58v70" />
      <path d="M160 112c18 0 32 14 32 30v86" />
      <path d="M118 214c8 26 22 40 42 54 20-14 34-28 42-54" />
    </svg>
  );
}

function DetailedFingerprint({ active }) {
  return (
    <svg className={`fingerprint-layer${active ? ' is-active' : ''}`} viewBox="0 0 320 320" fill="none">
      <path d="M160 42C104 42 60 86 60 142v42" />
      <path d="M160 60c-45 0-80 35-80 78v72" />
      <path d="M160 80c-36 0-64 28-64 62v88" />
      <path d="M160 100c-24 0-44 20-44 44v98" />
      <path d="M160 42c56 0 100 44 100 100v42" />
      <path d="M160 60c45 0 80 35 80 78v72" />
      <path d="M160 80c36 0 64 28 64 62v88" />
      <path d="M160 100c24 0 44 20 44 44v98" />
      <path d="M100 136c10-26 30-38 60-38s50 12 60 38" />
      <path d="M102 170c8 28 24 42 58 62 34-20 50-34 58-62" />
      <path d="M112 202c8 24 24 40 48 58" />
      <path d="M208 202c-8 24-24 40-48 58" />
      <path d="M140 136c0 26-6 50-16 72" />
      <path d="M180 136c0 26 6 50 16 72" />
    </svg>
  );
}

function PixelFingerprint({ active }) {
  const cells = Array.from({ length: 96 }, (_, i) => ({
    x: (i % 12) * 22,
    y: Math.floor(i / 12) * 22,
    tone: i % 7 === 0 ? 'gold' : i % 5 === 0 ? 'mint' : 'neutral',
    size: i % 3 === 0 ? 12 : 16,
  }));

  return (
    <div className={`fingerprint-layer pixel-layer${active ? ' is-active' : ''}`}>
      <svg viewBox="0 0 320 320" fill="none">
        <path d="M160 42C104 42 60 86 60 142v42" />
        <path d="M160 60c-45 0-80 35-80 78v72" />
        <path d="M160 80c-36 0-64 28-64 62v88" />
        <path d="M160 42c56 0 100 44 100 100v42" />
        <path d="M160 60c45 0 80 35 80 78v72" />
        <path d="M160 80c36 0 64 28 64 62v88" />
      </svg>
      <div className="pixel-cloud" aria-hidden="true">
        {cells.map((cell, index) => (
          <span
            key={index}
            className={`pixel-cloud-tile tone-${cell.tone}`}
            style={{ left: `${cell.x}px`, top: `${cell.y}px`, width: `${cell.size}px`, height: `${cell.size}px` }}
          />
        ))}
      </div>
    </div>
  );
}
