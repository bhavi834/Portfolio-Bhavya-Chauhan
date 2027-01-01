'use client';
import { Search, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Skill } from '../data';
import { onRequest } from './requests';

export type SkillUse = { label: string; href: string };
type Props = { groups: { title: string; skills: Skill[] }[]; uses: Record<string, SkillUse[]> };

/** Search the toolkit, then pick a skill to see where on this page it was used. */
export function SkillExplorer({ groups, uses }: Props) {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState('');
  const [usedOnly, setUsedOnly] = useState(false);
  const match = query.trim().toLowerCase();
  const shown = groups
    .map(group => ({ ...group, skills: group.skills.filter(skill => (!usedOnly || uses[skill.name]) && (!match || skill.name.toLowerCase().includes(match) || group.title.toLowerCase().includes(match))) }))
    .filter(group => group.skills.length);
  const count = shown.reduce((sum, group) => sum + group.skills.length, 0);
  const where = picked ? uses[picked] ?? [] : [];

  useEffect(() => onRequest('skill', name => { setQuery(''); setUsedOnly(false); setPicked(name); }), []);

  return <div className="skills">
    <label className="skill-search"><Search size={17} aria-hidden="true" />
      <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search skills, such as React or SQL" aria-label="Search skills" />
    </label>
    <label className="skill-used"><input type="checkbox" checked={usedOnly} onChange={event => setUsedOnly(event.target.checked)} /> Only skills with work behind them</label>
    <div className="skill-usage" role="status">
      {picked ? <>
        <p><strong>{picked}</strong>{where.length ? ' is used in' : ' is part of the toolkit. No project on this page lists it yet.'}</p>
        {where.map(use => <a key={use.href} href={use.href}>{use.label}</a>)}
        <button type="button" className="icon-button" aria-label="Clear selected skill" onClick={() => setPicked('')}><X size={14} /></button>
      </> : <p>Choose a skill to see where it was used. A dot marks skills with a project or internship behind them.</p>}
    </div>
    {shown.map(group => <div key={group.title} className="skill-row">
      <h3>{group.title}</h3>
      <ul className="chips">{group.skills.map(skill => <li key={skill.name}>
        <button type="button" className="chip" aria-pressed={picked === skill.name} data-used={uses[skill.name] ? true : undefined} onClick={() => setPicked(picked === skill.name ? '' : skill.name)}>
          {skill.icon && <span className="chip-icon"><Image src={`/logos/${skill.icon}.svg`} alt="" width={16} height={16} /></span>}
          {skill.name}
          {uses[skill.name] && <span className="chip-count" aria-hidden="true">{uses[skill.name].length}</span>}
        </button>
      </li>)}</ul>
    </div>)}
    <p className={count ? 'sr-only' : 'skill-none'} role="status">{count ? `${count} skills shown` : 'No skill matches that search.'}</p>
  </div>;
}
