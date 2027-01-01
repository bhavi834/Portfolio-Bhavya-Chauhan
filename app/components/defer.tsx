'use client';
import { use, type ReactNode } from 'react';

/**
 * Leaves a section as server HTML, without hydrating it, until it is near the screen or touched.
 * This keeps the first load from spending time on parts nobody has reached yet.
 * It must sit directly inside a Suspense boundary.
 */
const waits = new Map<string, Promise<void> | null>();

// Back and forward between anchors would otherwise reach the Next.js router, and a router update
// discards the HTML of sections still waiting. The front page has no client-side routes to restore.
if (typeof window !== 'undefined') {
  window.addEventListener('popstate', event => { if (window.location.pathname === '/') event.stopImmediatePropagation(); }, true);
}

function waitFor(id: string) {
  if (!waits.has(id)) {
    const section = document.getElementById(id);
    // No server HTML to keep (a fresh client render), so there is nothing to wait for.
    waits.set(id, section && new Promise<void>(resolve => {
      const events = ['pointerover', 'pointerdown', 'focusin', 'touchstart'];
      const ready = () => {
        observer.disconnect();
        events.forEach(name => section.removeEventListener(name, ready, true));
        waits.set(id, null);
        resolve();
      };
      const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) ready(); }, { rootMargin: '400px 0px' });
      observer.observe(section);
      events.forEach(name => section.addEventListener(name, ready, { capture: true, passive: true }));
    }));
  }
  return waits.get(id);
}

export function Defer({ section, children }: { section: string; children: ReactNode }) {
  if (typeof window !== 'undefined') {
    const wait = waitFor(section);
    if (wait) use(wait);
  }
  return children;
}
