'use client';
import { useState } from 'react';
import type { Project } from '../data';

/** The parts of a system as connected stages. Choosing a part explains it. */
export function ArchitectureDiagram({ name, stages }: { name: string; stages: Project['architecture'] }) {
  const [picked, setPicked] = useState(stages[1].nodes[0]);
  return <div className="diagram">
    <ol aria-label={`${name} architecture`}>{stages.map(stage => <li key={stage.stage}>
      <p>{stage.stage}</p>
      {stage.nodes.map(node => <button key={node.name} type="button" aria-pressed={picked.name === node.name} onClick={() => setPicked(node)}>{node.name}</button>)}
    </li>)}</ol>
    <p className="diagram-detail" role="status"><strong>{picked.name}.</strong> {picked.detail}</p>
  </div>;
}
