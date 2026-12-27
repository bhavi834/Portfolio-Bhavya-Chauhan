'use client';
import { useEffect, useState } from 'react';
import { projectFilters, projects } from '../data';

/** Sets an attribute on the project list and lets CSS hide the rest, so the cards stay server rendered. */
export function ProjectFilters() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]['id']>('all');
  const count = projects.filter(project => filter === 'all' || project.tags.includes(filter)).length;

  useEffect(() => { document.getElementById('project-list')?.setAttribute('data-filter', filter); }, [filter]);
  // A link or command that jumps to a project must never land on a hidden one.
  useEffect(() => {
    const reset = () => setFilter('all');
    window.addEventListener('portfolio:show-all', reset);
    window.addEventListener('hashchange', reset);
    return () => { window.removeEventListener('portfolio:show-all', reset); window.removeEventListener('hashchange', reset); };
  }, []);

  return <div className="filters" role="group" aria-label="Filter projects">
    {projectFilters.map(item => <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}
    <span className="sr-only" role="status">{count} of {projects.length} projects shown</span>
  </div>;
}
