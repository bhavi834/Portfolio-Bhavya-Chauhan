import { ArrowUpRight, Github } from 'lucide-react';
import { socials } from '../data';
import { contributions, repositories } from '../lib/github';
import { GithubExplorer } from './github-explorer';

export async function GithubActivity() {
  const [days, repos] = await Promise.all([contributions(), repositories()]);
  return <div className="github-card">
    <div className="github-head">
      <Github size={28} aria-hidden="true" />
      <div><h3>bhavi834</h3><p>Public activity on GitHub, refreshed daily</p></div>
      <a className="button secondary small" href={socials.github} target="_blank" rel="noopener noreferrer">View profile <ArrowUpRight size={14} /></a>
    </div>
    <GithubExplorer days={days} repos={repos} />
  </div>;
}
