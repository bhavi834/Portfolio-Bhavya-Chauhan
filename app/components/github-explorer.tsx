'use client';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Activity, Repository } from '../lib/github';
import { streaks } from '../lib/streaks';

type ContributionDay = { date: string; level: number; count: number };

const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const month = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const describe = (day: ContributionDay) => `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${format.format(new Date(day.date))}`;
const ranges = [{ days: 0, label: 'Past year', words: 'in the past year' }, { days: 182, label: '6 months', words: 'in six months' }, { days: 91, label: '3 months', words: 'in three months' }];

type Props = { start: string; counts: number[]; levels: string; total: number | null; repos: Repository[]; recent: Activity[] };

export function GithubExplorer({ start, counts, levels, total: publicRepos, repos, recent }: Props) {
  const days = useMemo(() => counts.map((count, index) => ({ date: new Date(Date.parse(start) + index * 86_400_000).toISOString().slice(0, 10), level: Number(levels[index]), count })), [start, counts, levels]);
  const [range, setRange] = useState(ranges[0]);
  const [language, setLanguage] = useState('All');
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState('picked');
  const [all, setAll] = useState(false);
  // Phones start with fewer cards, to keep the page short.
  const [shownAtFirst, setShownAtFirst] = useState(6);
  useEffect(() => { if (window.matchMedia('(max-width: 640px)').matches) setShownAtFirst(4); }, []);
  const [tip, setTip] = useState<{ index: number; x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const shown = useMemo(() => range.days ? days.slice(-range.days) : days, [days, range]);
  const total = shown.reduce((sum, day) => sum + day.count, 0);
  const active = shown.filter(day => day.count > 0).length;
  const languages = ['All', ...new Set(repos.flatMap(repo => repo.language ? [repo.language] : []))];
  const words = query.trim().toLowerCase();
  const matching = repos.filter(repo => (language === 'All' || repo.language === language) && `${repo.title} ${repo.about} ${repo.language ?? ''} ${repo.kind}`.toLowerCase().includes(words));
  if (order === 'updated') matching.sort((a, b) => b.updated.localeCompare(a.updated));
  if (order === 'stars') matching.sort((a, b) => b.stars - a.stars);
  const listed = all || words || language !== 'All' ? matching : matching.slice(0, shownAtFirst);
  const runs = streaks(shown.map(day => day.count));
  const starred = repos.some(repo => repo.stars > 0);
  // The first column starts on Sunday, so later first days are padded.
  const offset = shown.length ? new Date(shown[0].date).getUTCDay() : 0;
  // A year is 365 squares. Writing them as markup means React has one node to hydrate, not hundreds.
  const cells = useMemo(() => ({ __html: '<span></span>'.repeat(offset) + shown.map((day, index) => `<span data-level="${day.level}" data-index="${index}"></span>`).join('') }), [shown, offset]);
  // One label where each month begins, placed over its first week.
  const months = useMemo(() => {
    const found: { week: number; name: string }[] = [];
    shown.forEach((day, index) => {
      const name = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' }).format(new Date(day.date));
      const week = Math.floor((index + offset) / 7);
      if (found.at(-1)?.name !== name) found.push({ week, name });
    });
    // A month that only just starts the calendar would collide with the next label.
    return found.filter((item, index) => !found[index + 1] || found[index + 1].week - item.week >= 3);
  }, [shown, offset]);
  useEffect(() => {
    if (!tip) return;
    const cell = box.current?.querySelector(`[data-index="${tip.index}"]`);
    cell?.setAttribute('data-active', 'true');
    return () => cell?.removeAttribute('data-active');
  }, [tip, cells]);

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
        <div><dt>day current streak</dt><dd>{runs.current}</dd></div>
        <div><dt>day longest streak</dt><dd>{runs.longest}</dd></div>
        <div><dt>public repositories</dt><dd>{publicRepos ?? 'Unavailable'}</dd></div>
      </dl>
      <div className="calendar" ref={box}>
        <div className="calendar-scroll" tabIndex={0} role="group" aria-label={`Contribution calendar: ${total} contributions on ${active} days ${range.words}. Use the arrow keys to read single days.`} onKeyDown={keys} onBlur={() => setTip(null)}>
          <div className="calendar-sheet">
            <div className="calendar-months" aria-hidden="true">{months.map(item => <span key={`${item.name}-${item.week}`} style={{ gridColumn: item.week + 1 }}>{item.name}</span>)}</div>
            <div className="calendar-grid" onPointerOver={hover} onClick={hover} onPointerLeave={() => setTip(null)} dangerouslySetInnerHTML={cells} />
          </div>
        </div>
        {tip && shown[tip.index] && <p className="calendar-tip" style={{ left: tip.x, top: tip.y }} aria-hidden="true">{describe(shown[tip.index])}</p>}
        <p className="calendar-legend" aria-hidden="true">Less <i data-level="0" /><i data-level="1" /><i data-level="2" /><i data-level="3" /><i data-level="4" /> More</p>
        <p className="calendar-readout" role="status">{tip && shown[tip.index] ? describe(shown[tip.index]) : 'Hover, tap or use the arrow keys to read a day.'}</p>
      </div>
    </> : <p className="github-empty">The activity calendar is unavailable right now. You can see it on the GitHub profile.</p>}

    {repos.length > 0 ? <>
      <div className="repo-controls">
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search repositories" aria-label="Search repositories" />
        <select value={language} onChange={event => setLanguage(event.target.value)} aria-label="Filter repositories by language">{languages.map(item => <option key={item} value={item}>{item === 'All' ? 'All languages' : item}</option>)}</select>
        <select value={order} onChange={event => setOrder(event.target.value)} aria-label="Sort repositories">
          <option value="picked">Most relevant</option><option value="updated">Recently updated</option>{starred && <option value="stars">Most stars</option>}
        </select>
      </div>
      <ul className="repo-list" aria-label="Selected public repositories">{listed.map(repo => <li key={repo.url}>
        <p className="repo-kind">{repo.kind}</p>
        <h4>{repo.title}</h4>
        <p className="repo-about">{repo.about}</p>
        <p className="repo-meta"><span>{repo.language ?? 'Notes'}</span><span>Updated {month.format(new Date(repo.updated))}</span>{repo.stars > 0 && <span>{repo.stars} {repo.stars === 1 ? 'star' : 'stars'}</span>}{repo.forks > 0 && <span>{repo.forks} {repo.forks === 1 ? 'fork' : 'forks'}</span>}</p>
        <a className="text-link" href={repo.url} target="_blank" rel="noopener noreferrer" aria-label={`View repository: ${repo.title}`}>View repository <ArrowUpRight size={14} aria-hidden="true" /></a>
      </li>)}</ul>
      <p className="sr-only" role="status">{listed.length} repositories shown</p>
      {listed.length === 0 && <p className="github-empty">No repository matches that search.</p>}
      {!words && language === 'All' && matching.length > shownAtFirst && <button type="button" className="button secondary small" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${matching.length}`}</button>}
    </> : <p className="github-empty">The repository list is unavailable right now.</p>}

    {recent.length > 0 && <>
      <h4 className="github-sub">Recent public activity</h4>
      <ul className="recent">{recent.map(item => <li key={item.title}><span>{format.format(new Date(item.date))}</span> {item.what} <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a></li>)}</ul>
    </>}
  </>;
}
