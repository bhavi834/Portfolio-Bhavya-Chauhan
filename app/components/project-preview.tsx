'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Project } from '../data';

// Demos are fetched only when someone opens one.
const demos = {
  alertlens: dynamic(() => import('./demos/alertlens-demo'), { ssr: false }),
  safevision: dynamic(() => import('./demos/safevision-demo'), { ssr: false }),
  restovyn: dynamic(() => import('./demos/restovyn-demo'), { ssr: false }),
};

/** Tabs over real screenshots, a demo on sample data, a full-screen viewer and a clickable walkthrough of the workflow. */
export function ProjectPreview({ id, name, shots, steps }: Pick<Project, 'id' | 'name' | 'shots' | 'steps'>) {
  const labels = [...shots.map(shot => shot.label), 'How it works', 'Try it'];
  const Demo = demos[id];
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  // Screenshots stay mounted once viewed, so switching cross-fades without reloading.
  const [seen, setSeen] = useState([0]);
  const [viewing, setViewing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touch = useRef(0);
  const shot = shots[tab];

  function select(index: number) {
    setTab(index);
    if (index < shots.length) setSeen(list => list.includes(index) ? list : [...list, index]);
  }

  function move(event: React.KeyboardEvent) {
    const next = event.key === 'ArrowRight' ? tab + 1 : event.key === 'ArrowLeft' ? tab - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? labels.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    const index = (next + labels.length) % labels.length;
    select(index);
    tabs.current[index]?.focus();
  }

  useEffect(() => {
    const open = (event: Event) => { if ((event as CustomEvent<string>).detail === id) setTab(shots.length + 1); };
    window.addEventListener('portfolio:demo', open);
    return () => window.removeEventListener('portfolio:demo', open);
  }, [id, shots.length]);

  const turn = (by: number) => select((tab + by + shots.length) % shots.length);

  return <div className="preview">
    <div className="preview-tabs" role="tablist" aria-label={`${name} preview`} onKeyDown={move}>
      {labels.map((label, index) => <button key={label} ref={node => { tabs.current[index] = node; }} type="button" role="tab" id={`${id}-tab-${index}`} aria-selected={tab === index} aria-controls={`${id}-panel`} tabIndex={tab === index ? 0 : -1} onClick={() => select(index)}>{label}</button>)}
    </div>

    <div className="preview-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${tab}`}>
      {shot
        ? <figure className="shot">
          <button type="button" className="shot-button" aria-label={`Enlarge ${name} ${shot.label} screenshot`} onClick={() => { setViewing(true); dialog.current?.showModal(); }}>
            {shots.map((item, index) => seen.includes(index) && <Image key={item.src} className={index === tab ? 'is-active' : undefined} src={item.src} width={item.width} height={item.height} alt={index === tab ? item.alt : ''} sizes="(max-width: 1080px) 100vw, 660px" />)}
            <span className="shot-zoom" aria-hidden="true"><Maximize2 size={15} /></span>
          </button>
          <figcaption>{shot.caption}</figcaption>
        </figure>
        : tab > shots.length ? <Demo /> : <div className="walkthrough">
          <ol>{steps.map((item, index) => <li key={item.title}>
            <button type="button" aria-pressed={step === index} onClick={() => setStep(index)} onPointerEnter={() => setStep(index)}><span>{index + 1}</span>{item.title}</button>
            <p data-open={step === index}>{item.detail}</p>
          </li>)}</ol>
        </div>}
    </div>

    {shots.length > 0 && <dialog ref={dialog} className="viewer" aria-label={`${name} screenshots`} onClose={() => setViewing(false)}
      onKeyDown={event => { if (event.key === 'ArrowRight') turn(1); if (event.key === 'ArrowLeft') turn(-1); }}>
      {viewing && shot && <div className="viewer-body">
        <div className="viewer-bar">
          <p><strong>{name}</strong> {shot.label} <span>{tab + 1} of {shots.length}</span></p>
          <button type="button" className="icon-button" aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
        <div className="viewer-stage"
          onTouchStart={event => { touch.current = event.touches[0].clientX; }}
          onTouchEnd={event => { const distance = event.changedTouches[0].clientX - touch.current; if (Math.abs(distance) > 50) turn(distance < 0 ? 1 : -1); }}>
          <Image key={shot.src} src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="100vw" />
        </div>
        <div className="viewer-foot">
          <button type="button" className="icon-button" aria-label="Previous screenshot" onClick={() => turn(-1)}><ChevronLeft size={20} /></button>
          <p>{shot.caption}</p>
          <button type="button" className="icon-button" aria-label="Next screenshot" onClick={() => turn(1)}><ChevronRight size={20} /></button>
        </div>
      </div>}
    </dialog>}
  </div>;
}
