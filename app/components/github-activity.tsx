import { ArrowUpRight, Github } from 'lucide-react';
import { socials } from '../data';
import { contributions, languages, repositories } from '../lib/github';
import { GithubExplorer } from './github-explorer';

export async function GithubActivity() {
  const [days, repos, mix] = await Promise.all([contributions(), repositories(), languages()]);
  return <div className="github-card">
    <div className="github-head">
      <Github size={28} aria-hidden="true" />
      <div><h3>bhavi834</h3><p>Public activity, fetched {new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date())} and refreshed daily</p></div>
      <a className="button secondary small" href={socials.github} target="_blank" rel="noopener noreferrer">View profile <ArrowUpRight size={14} /></a>
    </div>
    {/* Dates are consecutive, so only the first one is sent to the browser. */}
    <GithubExplorer start={days[0]?.date ?? ''} counts={days.map(day => day.count)} levels={days.map(day => day.level).join('')} repos={repos} mix={mix} />
  </div>;
}
