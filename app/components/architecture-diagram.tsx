'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../data';

/** The parts of a system as connected stages. Choose a part, or step through them in order. */
export function ArchitectureDiagram({ name, stages }: { name: string; stages: Project['architecture'] }) {
  const parts = stages.flatMap(stage => stage.nodes);
  const [step, setStep] = useState(0);
  const picked = parts[step];
  return <div className="diagram">
    <ol aria-label={`${name} architecture`}>{stages.map(stage => <li key={stage.stage}>
      <p>{stage.stage}</p>
      {stage.nodes.map(node => <button key={node.name} type="button" aria-pressed={picked === node} data-done={parts.indexOf(node) < step || undefined} onClick={() => setStep(parts.indexOf(node))}>{node.name}</button>)}
    </li>)}</ol>
    <div className="diagram-walk">
      <button type="button" className="icon-button" aria-label="Previous part" disabled={step === 0} onClick={() => setStep(step - 1)}><ChevronLeft size={16} /></button>
      <p className="diagram-detail" role="status"><span>{step + 1} of {parts.length}</span><strong>{picked.name}.</strong> {picked.detail}</p>
      <button type="button" className="icon-button" aria-label="Next part" disabled={step === parts.length - 1} onClick={() => setStep(step + 1)}><ChevronRight size={16} /></button>
    </div>
  </div>;
}
