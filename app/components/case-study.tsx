'use client';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../data';
import { ArchitectureDiagram } from './architecture-diagram';

/** The body is built only when opened, so three closed case studies cost nothing at load. */
export function CaseStudy({ name, study, architecture }: { name: string; study: Project['study']; architecture: Project['architecture'] }) {
  const [opened, setOpened] = useState(false);
  return <details className="disclosure case-study" onToggle={event => { if (event.currentTarget.open) setOpened(true); }}>
    <summary>Technical case study: architecture and decisions <ChevronDown size={16} aria-hidden="true" /></summary>
    {opened && <div className="case-body">
      <h4>Architecture</h4>
      <ArchitectureDiagram name={name} stages={architecture} />
      <h4>Decisions</h4>
      <ul className="decisions">{study.decisions.map(item => <li key={item.title}><strong>{item.title}</strong><p>{item.detail}</p></li>)}</ul>
      <h4>Limits</h4>
      <ul className="bullets">{study.limits.map(line => <li key={line}>{line}</li>)}</ul>
    </div>}
  </details>;
}
