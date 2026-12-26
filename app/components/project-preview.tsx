'use client';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Project } from '../data';

/** Tabs over real screenshots and a clickable walkthrough of the workflow. */
export function ProjectPreview({ id, name, shots, steps }: Pick<Project, 'id' | 'name' | 'shots' | 'steps'>) {
  const labels = [...shots.map(shot => shot.label), 'How it works'];
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const shot = shots[tab];

  function move(event: React.KeyboardEvent) {
    const next = event.key === 'ArrowRight' ? tab + 1 : event.key === 'ArrowLeft' ? tab - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? labels.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    const index = (next + labels.length) % labels.length;
    setTab(index);
    tabs.current[index]?.focus();
  }

  return <div className="preview">
    <div className="preview-tabs" role="tablist" aria-label={`${name} preview`} onKeyDown={move}>
      {labels.map((label, index) => <button key={label} ref={node => { tabs.current[index] = node; }} type="button" role="tab" id={`${id}-tab-${index}`} aria-selected={tab === index} aria-controls={`${id}-panel`} tabIndex={tab === index ? 0 : -1} onClick={() => setTab(index)}>{label}</button>)}
    </div>

    <div className="preview-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${tab}`}>
      {shot
        ? <figure key={shot.src} className="shot">
          <button type="button" className="shot-button" aria-label={`Enlarge ${name} ${shot.label} screenshot`} onClick={() => dialog.current?.showModal()}>
            <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 1080px) 100vw, 660px" />
            <span className="shot-zoom" aria-hidden="true"><Maximize2 size={15} /></span>
          </button>
          <figcaption>{shot.caption}</figcaption>
        </figure>
        : <div className="walkthrough">
          <ol>{steps.map((item, index) => <li key={item.title}>
            <button type="button" aria-pressed={step === index} onClick={() => setStep(index)} onPointerEnter={() => setStep(index)}><span>{index + 1}</span>{item.title}</button>
            <p data-open={step === index}>{item.detail}</p>
          </li>)}</ol>
        </div>}
    </div>

    <dialog ref={dialog} className="lightbox" aria-label={`${name} screenshot`} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <button type="button" className="icon-button lightbox-close" aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X size={18} /></button>
      {shot && <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="100vw" />}
    </dialog>
  </div>;
}
