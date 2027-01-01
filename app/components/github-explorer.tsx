'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Repository } from '../lib/github';

type ContributionDay = { date: string; level: number; count: number };

const format = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const month = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const describe = (day: ContributionDay) => `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${format.format(new Date(day.date))}`;
const ranges = [{ days: 0, label: 'Past year', words: 'in the past year' }, { days: 182, label: '6 months', words: 'in six months' }, { days: 91, label: '3 months', words: 'in three months' }];

type Props = { start: string; counts: number[]; levels: string; repos: Repository[]; mix: { name: string; count: number }[] };

export function GithubExplorer({ start, counts, levels, repos, mix }: Props) {
  const days = useMemo(() => counts.map((count, index) => ({ date: new Date(Date.parse(start) + index * 86_400_000).toISOString().slice(0, 10), level: Number(levels[index]), count })), [start, counts, levels]);
  const [range, setRange] = useState(ranges[0]);
  const [language, setLanguage] = useState('All');
  const [tip, setTip] = useState<{ index: number; x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const shown = useMemo(() => range.days ? days.slice(-range.days) : days, [days, range]);
  const total = shown.reduce((sum, day) => sum + day.count, 0);
  const active = shown.filter(day => day.count > 0).length;
  const languages = ['All', ...new Set(repos.flatMap(repo => repo.language ? [repo.language] : []))];
  const listed = repos.filter(repo => language === 'All' || repo.language === language);
  // The first column starts on Sunday, so later first days are padded.
  const offset = shown.length ? new Date(shown[0].date).getUTCDay() : 0;
  // A year is 365 squares. Writing them as markup means React has one node to hydrate, not hundreds.
  const cells = useMemo(() => ({ __html: '<span></span>'.repeat(offset) + shown.map((day, index) => `<span data-level="${day.level}" data-index="${index}"></span>`).join('') }), [shown, offset]);
  const streak = shown.reduce((run, day) => { const now = day.count > 0 ? run.now + 1 : 0; return { now, best: Math.max(run.best, now) }; }, { now: 0, best: 0 }).best;

  const months = [...shown.reduce((map, day) => map.set(day.date.slice(0, 7), (map.get(day.date.slice(0, 7)) ?? 0) + day.count), new Map<string, number>())];
  const peak = Math.max(1, ...months.map(([, sum]) => sum));
  const week = shown.reduce((sums, day) => { sums[new Date(day.date).getUTCDay()] += day.count; return sums; }, [0, 0, 0, 0, 0, 0, 0]);
  const weekPeak = Math.max(1, ...week);
  const mixed = mix.reduce((sum, item) => sum + item.count, 0);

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
        <div><dt>days with a contribution</dt><dd>{active}</dd></div>
        <div><dt>most in one day</dt><dd>{Math.max(0, ...shown.map(day => day.count))}</dd></div>
        <div><dt>days in the longest streak</dt><dd>{streak}</dd></div>
      </dl>
      <div className="calendar" ref={box}>
        <div className="calendar-scroll" tabIndex={0} role="group" aria-label={`Contribution calendar: ${total} contributions on ${active} days ${range.words}. Use the arrow keys to read single days.`} onKeyDown={keys} onBlur={() => setTip(null)}>
          <div className="calendar-grid" onPointerOver={hover} onClick={hover} onPointerLeave={() => setTip(null)} dangerouslySetInnerHTML={cells} />
        </div>
        {tip && shown[tip.index] && <p className="calendar-tip" style={{ left: tip.x, top: tip.y }} aria-hidden="true">{describe(shown[tip.index])}</p>}
        <p className="calendar-readout" role="status">{tip && shown[tip.index] ? describe(shown[tip.index]) : 'Hover, tap or use the arrow keys to read a day.'}</p>
      </div>
      <h4 className="github-sub">By month</h4>
      <ol className="month-bars">{months.map(([key, sum]) => {
        const name = month.format(new Date(`${key}-01`));
        return <li key={key} title={`${sum} contributions in ${name}`}><span style={{ height: `${Math.max(sum / peak * 100, sum ? 4 : 0)}%` }} /><small aria-hidden="true">{name.slice(0, 1)}</small><em className="sr-only">{name}: {sum}</em></li>;
      })}</ol>
      <h4 className="github-sub">By day of the week</h4>
      <ol className="week-bars">{week.map((sum, index) => <li key={index}><small>{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][index]}</small><span style={{ width: `${sum / weekPeak * 100}%` }} /><b>{sum}</b></li>)}</ol>
    </> : <p className="github-empty">The activity calendar is unavailable right now. You can see it on the GitHub profile.</p>}

    {mixed > 0 && <>
      <h4 className="github-sub">Main language of {mixed} public repositories, forks left out</h4>
      <div className="language-bar" aria-hidden="true">{mix.map((item, index) => <span key={item.name} data-rank={Math.min(index, 4)} style={{ flexGrow: item.count }} />)}</div>
      <ul className="language-key">{mix.map((item, index) => <li key={item.name}><span data-rank={Math.min(index, 4)} />{item.name} <b>{item.count}</b></li>)}</ul>
    </>}

    {repos.length > 0 && <>
      {languages.length > 2 && <div className="filters small" role="group" aria-label="Filter repositories by language">{languages.map(item => <button key={item} type="button" aria-pressed={language === item} onClick={() => setLanguage(item)}>{item}</button>)}</div>}
      <ul className="repo-list" aria-label="Selected public repositories">{listed.map(repo => <li key={repo.name}>
        <a href={repo.url} target="_blank" rel="noopener noreferrer">
          <strong>{repo.name.split('--')[0].replace(/-+$/, '').replace(/-/g, ' ')}</strong>
          <span>{repo.language ? `${repo.language}, ` : ''}updated {month.format(new Date(repo.updated))}{repo.stars > 0 ? `, ${repo.stars} ${repo.stars === 1 ? 'star' : 'stars'}` : ''}</span>
        </a>
      </li>)}</ul>
    </>}
  </>;
}
