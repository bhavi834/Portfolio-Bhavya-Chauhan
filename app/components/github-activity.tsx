import { ArrowUpRight, Github } from 'lucide-react';
import { socials } from '../data';
import { activity, contributions, repositories } from '../lib/github';
import { GithubExplorer } from './github-explorer';

export async function GithubActivity() {
  const [days, repos, recent] = await Promise.all([contributions(), repositories(), activity()]);
  return <div className="tile github-card">
    <div className="github-head">
      <Github size={28} aria-hidden="true" />
      <div><h3>bhavi834</h3><p>Public data, last updated {new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date())} IST and refreshed daily</p></div>
      <a className="button secondary small" href={socials.github} target="_blank" rel="noopener noreferrer">View profile <ArrowUpRight size={14} aria-hidden="true" /></a>
    </div>
    {/* Dates are consecutive, so only the first one is sent to the browser. */}
    <GithubExplorer start={days[0]?.date ?? ''} counts={days.map(day => day.count)} levels={days.map(day => day.level).join('')} total={repos.total} repos={repos.list} recent={recent} />
  </div>;
}
