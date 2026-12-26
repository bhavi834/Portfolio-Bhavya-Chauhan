import { ArrowUpRight, Github } from 'lucide-react';
import { socials } from '../data';
import { contributions, repositories } from '../lib/github';
import { ContributionCalendar } from './contribution-calendar';

const month = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export async function GithubActivity() {
  const [days, repos] = await Promise.all([contributions(), repositories()]);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const active = days.filter(day => day.count > 0).length;
  const summary = `${total} public contributions on ${active} days in the past year`;

  return <div className="github-card">
    <div className="github-head">
      <Github size={28} aria-hidden="true" />
      <div><h3>bhavi834</h3><p>Public activity on GitHub, refreshed daily</p></div>
      <a className="button secondary small" href={socials.github} target="_blank" rel="noopener noreferrer">View profile <ArrowUpRight size={14} /></a>
    </div>
    {days.length > 0
      ? <>
        <dl className="github-figures">
          <div><dt>contributions in the past year</dt><dd>{total.toLocaleString('en-IN')}</dd></div>
          <div><dt>days with a contribution</dt><dd>{active}</dd></div>
          <div><dt>most in one day</dt><dd>{Math.max(...days.map(day => day.count))}</dd></div>
        </dl>
        <ContributionCalendar days={days} summary={summary} />
      </>
      : <p className="github-empty">The activity calendar is unavailable right now. You can see it on the GitHub profile.</p>}
    {repos.length > 0 && <ul className="repo-list" aria-label="Selected public repositories">{repos.map(repo => <li key={repo.name}>
      <a href={repo.url} target="_blank" rel="noopener noreferrer">
        <strong>{repo.name.split('--')[0].replace(/-+$/, '').replace(/-/g, ' ')}</strong>
        <span>{repo.language ? `${repo.language}, ` : ''}updated {month.format(new Date(repo.updated))}</span>
      </a>
    </li>)}</ul>}
  </div>;
}
