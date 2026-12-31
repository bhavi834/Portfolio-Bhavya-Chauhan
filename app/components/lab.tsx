'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { onRequest } from './requests';

const loading = () => <p className="demo-loading" role="status">Loading the demonstration</p>;
// Each demonstration is fetched only once the lab is near the screen.
const demos = {
  alertlens: dynamic(() => import('./demos/alertlens-demo'), { ssr: false, loading }),
  safevision: dynamic(() => import('./demos/safevision-demo'), { ssr: false, loading }),
  restovyn: dynamic(() => import('./demos/restovyn-demo'), { ssr: false, loading }),
};
type Id = keyof typeof demos;

const experiments: { id: Id; name: string; title: string; notes: { term: string; text: string }[] }[] = [
  { id: 'alertlens', name: 'AlertLens', title: 'Turn an alert storm into incidents', notes: [
    { term: 'TF-IDF', text: 'Weighs the words in each alert, so rare, telling words count for more than common ones.' },
    { term: 'DBSCAN', text: 'Groups alerts that sit close together in wording and time, without being told how many groups to expect.' },
    { term: 'Correlation', text: 'Each group becomes one incident to score and investigate.' },
  ] },
  { id: 'safevision', name: 'SafeVision', title: 'Match a hard hat to a head', notes: [
    { term: 'Two detectors', text: 'One YOLOv8 model finds people, a custom one finds hard hats.' },
    { term: 'Association', text: 'A hat counts only when it sits on that person’s head.' },
    { term: 'Safety limit', text: 'Hard hats only, not field-validated. A person reviews every result before acting.' },
  ] },
  { id: 'restovyn', name: 'RESTOVYN', title: 'Follow an order through a restaurant', notes: [
    { term: 'Modules', text: 'Point of sale, reservations, inventory and order management.' },
    { term: 'Architecture', text: 'A multi-tenant Laravel application with a MySQL or MariaDB database.' },
    { term: 'My part', text: 'A professional contribution. Code, data and internal screens stay private.' },
  ] },
];

export function Lab() {
  const [active, setActive] = useState<Id>('alertlens');
  const [near, setNear] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect(); } }, { rootMargin: '300px' });
    if (box.current) observer.observe(box.current);
    // A case study links here as /?demo=<project>#lab.
    const wanted = new URLSearchParams(location.search).get('demo');
    if (wanted && wanted in demos) setActive(wanted as Id);
    const stop = onRequest('demo', id => { setActive(id as Id); setNear(true); });
    return () => { observer.disconnect(); stop(); };
  }, []);

  function keys(event: React.KeyboardEvent) {
    const at = experiments.findIndex(item => item.id === active);
    const next = event.key === 'ArrowRight' ? at + 1 : event.key === 'ArrowLeft' ? at - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? experiments.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    const index = (next + experiments.length) % experiments.length;
    setActive(experiments[index].id);
    tabs.current[index]?.focus();
  }

  const Demo = demos[active];
  const current = experiments.find(item => item.id === active)!;
  return <div className="lab" ref={box}>
    <div className="lab-tabs" role="tablist" aria-label="Demonstrations" onKeyDown={keys}>
      {experiments.map((item, index) => <button key={item.id} ref={node => { tabs.current[index] = node; }} type="button" role="tab" id={`lab-tab-${item.id}`} aria-selected={active === item.id} aria-controls="lab-panel" tabIndex={active === item.id ? 0 : -1} onClick={() => setActive(item.id)}>
        <span>{item.name}</span><small>{item.title}</small>
      </button>)}
    </div>
    <div className={`lab-panel tone-${active}`} id="lab-panel" role="tabpanel" aria-labelledby={`lab-tab-${active}`}>
      <div className="lab-stage">{near ? <Demo /> : loading()}</div>
      <aside className="lab-notes">
        <h3>How it works</h3>
        <dl>{current.notes.map(note => <div key={note.term}><dt>{note.term}</dt><dd>{note.text}</dd></div>)}</dl>
        <a className="text-link" href={`/projects/${current.id}`}>Read the {current.name} case study</a>
      </aside>
    </div>
  </div>;
}
