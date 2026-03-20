'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export function Providers({ children }) {
  const cursorRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      gestureOrientation: 'vertical',
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
    });

    let frame = 0;
    const raf = (time) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };

    frame = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -10% 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return undefined;

    const cursor = cursorRef.current;
    if (!cursor) return undefined;

    const state = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      tx: window.innerWidth / 2,
      ty: window.innerHeight / 2,
      visible: false,
    };

    let frame = 0;
    const tick = () => {
      state.x += (state.tx - state.x) * 0.22;
      state.y += (state.ty - state.y) * 0.22;
      cursor.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
      cursor.style.opacity = state.visible ? '1' : '0';
      frame = window.requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      state.visible = true;
      state.tx = event.clientX;
      state.ty = event.clientY;
      cursor.classList.toggle('is-link', Boolean(event.target.closest('a, button, input, textarea')));
    };

    const onLeave = () => {
      state.visible = false;
    };

    frame = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <>
      {children}
      <div ref={cursorRef} className="site-cursor" aria-hidden="true">
        <span />
        <span />
      </div>
    </>
  );
}
