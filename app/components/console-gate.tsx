'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// The console is downloaded only when someone asks for it.
const DevConsole = dynamic(() => import('./dev-console'), { ssr: false });

export function ConsoleGate() {
  const [asked, setAsked] = useState(0);
  useEffect(() => {
    const show = () => setAsked(count => count + 1);
    if (new URLSearchParams(location.search).get('view') === 'console') show();
    window.addEventListener('portfolio:console', show);
    return () => window.removeEventListener('portfolio:console', show);
  }, []);
  return asked ? <DevConsole asked={asked} /> : null;
}
