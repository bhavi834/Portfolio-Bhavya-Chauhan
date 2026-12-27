'use client';
import { Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { navLinks, projects, research, socials } from '../data';
import { toggleTheme } from './theme';

type Command = { group: string; label: string; keywords?: string; run: () => void };

function goTo(id: string) {
  window.dispatchEvent(new Event('portfolio:show-all'));
  document.documentElement.dataset.full = '';
  window.history.pushState(null, '', `#${id}`);
  // Wait a frame so a filtered-out project is back before scrolling to it.
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
}
const open = (href: string) => window.open(href, '_blank', 'noopener,noreferrer');

const commands: Command[] = [
  ...navLinks.map(link => ({ group: 'Go to', label: link.label, run: () => goTo(link.id) })),
  ...projects.map(project => ({ group: 'Projects', label: project.name, keywords: `${project.kind} ${project.stack.map(skill => skill.name).join(' ')}`, run: () => goTo(`project-${project.id}`) })),
  ...research.map(item => ({ group: 'Research', label: item.short, keywords: item.title, run: () => goTo(item.id) })),
  { group: 'Actions', label: 'Preview resume', keywords: 'cv', run: () => window.dispatchEvent(new Event('portfolio:resume')) },
  { group: 'Actions', label: 'Download resume', keywords: 'cv pdf', run: () => { const link = document.createElement('a'); link.href = '/Bhavya-Chauhan-Resume.pdf'; link.download = ''; link.click(); } },
  { group: 'Actions', label: 'Switch theme', keywords: 'dark light', run: toggleTheme },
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
  const found = commands.filter(command => words.every(word => `${command.group} ${command.label} ${command.keywords ?? ''}`.toLowerCase().includes(word)));
  const active = Math.min(index, found.length - 1);

  function show() {
    setQuery(''); setIndex(0); setVisible(true);
    if (!dialog.current?.open) dialog.current?.showModal();
  }
  function choose(command: Command) {
    dialog.current?.close();
    command.run();
  }

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close(); else show();
      }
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
          <span>{command.label}</span><small>{command.group}</small>
        </li>)}</ul>
        {found.length === 0 && <p className="palette-empty">Nothing matches that search.</p>}
        <p className="palette-hint">Arrow keys to move, Enter to open, Esc to close</p>
      </div>}
    </dialog>
  </>;
}
