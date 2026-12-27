'use client';
import { useRef, useState } from 'react';
import type { ContributionDay, Repository } from '../lib/github';

const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const month = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const describe = (day: ContributionDay) => `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${format.format(new Date(day.date))}`;
const ranges = [{ days: 0, label: 'Past year', words: 'in the past year' }, { days: 182, label: '6 months', words: 'in six months' }, { days: 91, label: '3 months', words: 'in three months' }];

export function GithubExplorer({ days, repos }: { days: ContributionDay[]; repos: Repository[] }) {
  const [range, setRange] = useState(ranges[0]);
  const [language, setLanguage] = useState('All');
  const [tip, setTip] = useState<{ index: number; x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const shown = range.days ? days.slice(-range.days) : days;
  const total = shown.reduce((sum, day) => sum + day.count, 0);
  const active = shown.filter(day => day.count > 0).length;
  const languages = ['All', ...new Set(repos.flatMap(repo => repo.language ? [repo.language] : []))];
  const listed = repos.filter(repo => language === 'All' || repo.language === language);
  // The first column starts on Sunday, so later first days are padded.
  const offset = shown.length ? new Date(shown[0].date).getUTCDay() : 0;

  function point(index: number) {
    const cell = box.current?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    if (!cell || !box.current) return;
    cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const outer = box.current.getBoundingClientRect(), inner = cell.getBoundingClientRect();
    setTip({ index, x: Math.min(Math.max(inner.x - outer.x + inner.width / 2, 100), outer.width - 100), y: inner.y - outer.y });
  }
  function hover(event: React.SyntheticEvent) {
    const index = (event.target as HTMLElement).dataset.index;
    if (index !== undefined) point(Number(index));
  }
  function keys(event: React.KeyboardEvent) {
    const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key];
    if (step === undefined) { if (event.key === 'Escape') setTip(null); return; }
    event.preventDefault();
    point(tip ? Math.min(Math.max(tip.index + step, 0), shown.length - 1) : shown.length - 1);
  }

  return <>
    {days.length > 0 ? <>
      <div className="filters small" role="group" aria-label="Contribution period">{ranges.map(item => <button key={item.label} type="button" aria-pressed={range === item} onClick={() => { setRange(item); setTip(null); }}>{item.label}</button>)}</div>
      <dl className="github-figures">
        <div><dt>contributions {range.words}</dt><dd>{total.toLocaleString('en-IN')}</dd></div>
        <div><dt>days with a contribution</dt><dd>{active}</dd></div>
        <div><dt>most in one day</dt><dd>{Math.max(0, ...shown.map(day => day.count))}</dd></div>
      </dl>
      <div className="calendar" ref={box}>
        <div className="calendar-scroll" tabIndex={0} role="group" aria-label={`Contribution calendar: ${total} contributions on ${active} days ${range.words}. Use the arrow keys to read single days.`} onKeyDown={keys} onBlur={() => setTip(null)}>
          <div className="calendar-grid" onPointerOver={hover} onClick={hover} onPointerLeave={() => setTip(null)}>
            {Array.from({ length: offset }, (_, index) => <span key={index} />)}
            {shown.map((day, index) => <span key={day.date} data-level={day.level} data-index={index} data-active={tip?.index === index || undefined} />)}
          </div>
        </div>
        {tip && shown[tip.index] && <p className="calendar-tip" style={{ left: tip.x, top: tip.y }} aria-hidden="true">{describe(shown[tip.index])}</p>}
        <p className="calendar-readout" role="status">{tip && shown[tip.index] ? describe(shown[tip.index]) : 'Hover, tap or use the arrow keys to read a day.'}</p>
      </div>
    </> : <p className="github-empty">The activity calendar is unavailable right now. You can see it on the GitHub profile.</p>}

    {repos.length > 0 && <>
      {languages.length > 2 && <div className="filters small" role="group" aria-label="Filter repositories by language">{languages.map(item => <button key={item} type="button" aria-pressed={language === item} onClick={() => setLanguage(item)}>{item}</button>)}</div>}
      <ul className="repo-list" aria-label="Selected public repositories">{listed.map(repo => <li key={repo.name}>
        <a href={repo.url} target="_blank" rel="noopener noreferrer">
          <strong>{repo.name.split('--')[0].replace(/-+$/, '').replace(/-/g, ' ')}</strong>
          <span>{repo.language ? `${repo.language}, ` : ''}updated {month.format(new Date(repo.updated))}</span>
        </a>
      </li>)}</ul>
    </>}
  </>;
}
