'use client';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Project } from '../data';

/** The parts of a system as connected stages. Choose a part, or step through them in order. */
export function ArchitectureDiagram({ name, stages }: { name: string; stages: Project['architecture'] }) {
  const parts = stages.flatMap(stage => stage.nodes);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const picked = parts[step];
  const end = step === parts.length - 1;
  const show = (index: number) => { setPlaying(false); setStep(index); };

  // Walks the data path one part at a time, and stops at the last.
  useEffect(() => {
    if (!playing) return;
    if (end) { setPlaying(false); return; }
    const timer = setTimeout(() => setStep(step + 1), 1800);
    return () => clearTimeout(timer);
  }, [playing, step, end]);
  return <div className="diagram">
    <ol aria-label={`${name} architecture`}>{stages.map(stage => <li key={stage.stage}>
      <p>{stage.stage}</p>
      {stage.nodes.map(node => <button key={node.name} type="button" aria-pressed={picked === node} data-done={parts.indexOf(node) < step || undefined} onClick={() => show(parts.indexOf(node))}>{node.name}</button>)}
    </li>)}</ol>
    <div className="diagram-walk">
      <button type="button" className="icon-button" aria-label={playing ? `Pause the ${name} walkthrough` : `Play the ${name} walkthrough`} aria-pressed={playing} onClick={() => { if (!playing && end) setStep(0); setPlaying(!playing); }}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
      <button type="button" className="icon-button" aria-label="Previous part" disabled={step === 0} onClick={() => show(step - 1)}><ChevronLeft size={16} /></button>
      <p className="diagram-detail" role="status"><span>{step + 1} of {parts.length}</span><strong>{picked.name}.</strong> {picked.detail}</p>
      <button type="button" className="icon-button" aria-label="Next part" disabled={step === parts.length - 1} onClick={() => show(step + 1)}><ChevronRight size={16} /></button>
    </div>
  </div>;
}
