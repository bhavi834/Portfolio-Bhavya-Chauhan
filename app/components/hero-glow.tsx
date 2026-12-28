'use client';
import { useEffect, useRef } from 'react';

/** Lights the hero grid around a mouse pointer. Touch screens and reduced motion keep the still grid. */
export function HeroGlow() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = glow.current;
    const hero = layer?.parentElement;
    if (!layer || !hero || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0, x = 0, y = 0;
    const move = (event: PointerEvent) => {
      x = event.clientX; y = event.clientY;
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        const box = hero.getBoundingClientRect();
        layer.style.setProperty('--x', `${x - box.left}px`);
        layer.style.setProperty('--y', `${y - box.top}px`);
        layer.dataset.on = '';
      });
    };
    const leave = () => { delete layer.dataset.on; };
    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave); };
  }, []);

  return <div ref={glow} className="hero-glow" aria-hidden="true" />;
}
