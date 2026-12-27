import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data';
import { CaseStudy } from './case-study';
import { CopyButton } from './copy-button';
import { ProjectPreview } from './project-preview';
import { SkillChip } from './tech';

export function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  return <article id={`project-${project.id}`} className={`project project-${project.id}`} data-tags={project.tags.join(' ')} aria-labelledby={`${project.id}-title`}>
    <div className="project-intro">
      <div className="project-head">
        <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        {project.logo && <span className="project-logo"><Image src={project.logo} width={34} height={34} alt="" /></span>}
      </div>
      <p className="project-meta">{project.kind}</p>
      <h3 id={`${project.id}-title`}>{project.name}</h3>
      <p className="project-role">{project.role}</p>
      <p className="project-problem">{project.problem}</p>
    </div>
    <ProjectPreview id={project.id} name={project.name} shots={project.shots} steps={project.steps} />
    <div className="project-details">
      {project.figures.length > 0 && <dl className="figures">{project.figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd>{figure.value}</dd></div>)}</dl>}
      <ul className="bullets">{project.result.map(line => <li key={line}>{line}</li>)}</ul>
      <ul className="chips" aria-label={`${project.name} tech stack`}>{project.stack.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul>
      <div className="project-links">{project.links.map(link => <a key={link.href} className="button secondary small" href={link.href} aria-label={`${link.label}: ${project.name}`} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={14} /></a>)}
        <CopyButton value={`/#project-${project.id}`} label={`Copy link to ${project.name}`} text="Share" />
      </div>
    </div>
    <CaseStudy name={project.name} study={project.study} architecture={project.architecture} />
  </article>;
}
