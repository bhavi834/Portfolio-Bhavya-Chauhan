'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { Project } from '../data';

const loading = () => <p className="demo-loading" role="status">Loading the demonstration</p>;
// Each demonstration is fetched only once its section is near the screen.
const demos = {
  alertlens: dynamic(() => import('./demos/alertlens-demo'), { ssr: false, loading }),
  safevision: dynamic(() => import('./demos/safevision-demo'), { ssr: false, loading }),
  restovyn: dynamic(() => import('./demos/restovyn-demo'), { ssr: false, loading }),
};

export function ProjectDemo({ id }: { id: Project['id'] }) {
  const [near, setNear] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect(); } }, { rootMargin: '300px' });
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const Demo = demos[id];
  return <div className={`lab-stage tone-${id}`} ref={box}>{near ? <Demo /> : loading()}</div>;
}
