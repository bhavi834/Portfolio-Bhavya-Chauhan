'use client';
import { Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { experience, moreLinks, navLinks, projects, research, skillGroups, socials } from '../data';
import { request } from './requests';
import { setTheme, toggleTheme } from './theme';

type Command = { group: string; label: string; keywords?: string; keys?: string; run: () => void };

// After "g", one of these letters jumps to a section.
const jumps: Record<string, string> = { p: 'projects', r: 'research', e: 'experience', c: 'contact' };
const jumpKey = (id: string) => Object.keys(jumps).find(key => jumps[key] === id);
// Single-key shortcuts can be switched off, since they can clash with assistive tools.
const shortcutsOn = () => { try { return localStorage.getItem('shortcuts') !== 'off'; } catch { return true; } };
const flipShortcuts = () => { try { localStorage.setItem('shortcuts', shortcutsOn() ? 'off' : 'on'); } catch { /* Storage can be blocked. */ } };

function goTo(id: string) {
  // Sections live on the front page. From any other page, go there first.
  if (!document.getElementById(id)) { window.location.assign(`/#${id}`); return; }
  window.dispatchEvent(new Event('portfolio:show-all'));
  document.documentElement.dataset.full = '';
  window.history.pushState(null, '', `#${id}`);
  // Wait a frame so a filtered-out project is back before scrolling to it.
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
}
const open = (href: string) => window.open(href, '_blank', 'noopener,noreferrer');

const commands: Command[] = [
  ...[...navLinks, ...moreLinks].map(link => ({ group: 'Go to', label: link.label, keys: jumpKey(link.id) && `g ${jumpKey(link.id)}`, run: () => goTo(link.id) })),
  ...projects.map(project => ({ group: 'Projects', label: project.name, keywords: `${project.kind} ${project.stack.map(skill => skill.name).join(' ')}`, run: () => goTo(`project-${project.id}`) })),
  ...projects.map(project => ({ group: 'Demos', label: `Try the ${project.name} demo`, keywords: 'interactive sample', run: () => { goTo('lab'); request('demo', project.id); } })),
  ...projects.map(project => ({ group: 'Case studies', label: `${project.name} case study`, keywords: project.kind, run: () => window.location.assign(`/projects/${project.id}`) })),
  ...experience.map(job => ({ group: 'Experience', label: `${job.company}, ${job.role}`, keywords: `internship ${job.tech.join(' ')}`, run: () => goTo('experience') })),
  ...research.map(item => ({ group: 'Research', label: item.short, keywords: item.title, run: () => goTo(item.id) })),
  ...skillGroups.flatMap(group => group.skills).map(skill => ({ group: 'Skills', label: skill.name, run: () => { goTo('stack'); request('skill', skill.name); } })),
  { group: 'Actions', label: 'Quick profile', keywords: 'recruiter summary hire', run: () => window.dispatchEvent(new Event('portfolio:quick')) },
  { group: 'Actions', label: 'Preview resume', keywords: 'cv', run: () => { if (document.getElementById('home')) window.dispatchEvent(new Event('portfolio:resume')); else window.open('/Bhavya-Chauhan-Resume.pdf', '_blank'); } },
  { group: 'Actions', label: 'Download resume', keywords: 'cv pdf', run: () => { const link = document.createElement('a'); link.href = '/Bhavya-Chauhan-Resume.pdf'; link.download = ''; link.click(); } },
  { group: 'Actions', label: 'Switch theme', keywords: 'dark light', keys: 't', run: toggleTheme },
  { group: 'Actions', label: 'Use system theme', keywords: 'dark light auto', run: () => setTheme('system') },
  { group: 'Actions', label: 'Copy email address', keywords: 'contact mail', run: () => { navigator.clipboard.writeText(socials.email).catch(() => goTo('contact')); } },
  { group: 'Actions', label: 'Open GitHub', run: () => open(socials.github) },
  { group: 'Actions', label: 'Open LinkedIn', run: () => open(socials.linkedin) },
];

export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const [single, setSingle] = useState(true);
  const all: Command[] = [...commands, { group: 'Actions', label: `Turn single-key shortcuts ${single ? 'off' : 'on'}`, keywords: 'keyboard help', run: flipShortcuts }];
  // Skills are long, so they are listed only once something is typed.
  const found = all.filter(command => (words.length > 0 || command.group !== 'Skills') && words.every(word => `${command.group} ${command.label} ${command.keywords ?? ''}`.toLowerCase().includes(word)));
  // A name typed in full beats a project or section that only mentions it.
  found.sort((a, b) => Number(b.label.toLowerCase() === words.join(' ')) - Number(a.label.toLowerCase() === words.join(' ')));
  const active = Math.min(index, found.length - 1);

  function show() {
    setQuery(''); setIndex(0); setVisible(true); setSingle(shortcutsOn());
    if (!dialog.current?.open) dialog.current?.showModal();
  }
  function choose(command: Command) {
    dialog.current?.close();
    command.run();
  }

  useEffect(() => {
    let leader = 0;
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close(); else show();
        return;
      }
      const typing = (event.target as HTMLElement).closest?.('input, textarea, select, [contenteditable="true"]');
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || typing || document.querySelector('dialog[open]') || !shortcutsOn()) return;
      const key = event.key.toLowerCase();
      if (key === '/' || key === '?') { event.preventDefault(); show(); }
      else if (Date.now() - leader < 1200 && jumps[key]) { event.preventDefault(); leader = 0; goTo(jumps[key]); }
      else if (key === 'g') leader = Date.now();
      else if (key === 't') toggleTheme();
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  useEffect(() => { document.getElementById(`command-${active}`)?.scrollIntoView({ block: 'nearest' }); }, [active]);

  function keys(event: React.KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (found.length) setIndex((active + (event.key === 'ArrowDown' ? 1 : -1) + found.length) % found.length);
    }
    if (event.key === 'Enter' && found[active]) { event.preventDefault(); choose(found[active]); }
  }

  return <>
    <button type="button" className="icon-button palette-toggle" aria-label="Search the site (Ctrl or Command K)" aria-haspopup="dialog" title="Search (Ctrl K)" onClick={show}><Search size={17} /></button>
    <dialog ref={dialog} className="palette" aria-label="Search the site" onClose={() => setVisible(false)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      {visible && <div>
        <label className="palette-input"><Search size={18} aria-hidden="true" />
          <input autoFocus role="combobox" aria-expanded="true" aria-controls="command-list" aria-activedescendant={found[active] ? `command-${active}` : undefined} aria-label="Search sections, projects and actions" placeholder="Search sections, projects, actions" value={query} onChange={event => { setQuery(event.target.value); setIndex(0); }} onKeyDown={keys} />
        </label>
        <ul id="command-list" role="listbox" aria-label="Results">{found.map((command, position) => <li key={`${command.group}-${command.label}`} id={`command-${position}`} role="option" aria-selected={position === active} onPointerMove={() => setIndex(position)} onClick={() => choose(command)}>
          <span>{command.label}</span><small>{command.keys && single && <kbd>{command.keys}</kbd>}{command.group}</small>
        </li>)}</ul>
        {found.length === 0 && <p className="palette-empty">Nothing matches that search.</p>}
        <p className="palette-hint">Arrow keys to move, Enter to open, Esc to close{single && ', / to search from anywhere'}</p>
      </div>}
    </dialog>
  </>;
}
