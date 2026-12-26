import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data';
import { ProjectShot } from './project-shot';
import { SkillChip } from './tech';

export function ProjectShowcase({ project, index }: { project: Project; index: number }) {
  const flow = <ol className="flow">{project.steps.map(step => <li key={step.title}><strong>{step.title}</strong><span>{step.detail}</span></li>)}</ol>;

  return <article className={`project project-${project.id}`} aria-labelledby={`${project.id}-title`}>
    <header className="project-head">
      {project.logo && <span className="project-logo"><Image src={project.logo} width={40} height={40} alt="" /></span>}
      <div className="project-title">
        <p className="project-meta">{String(index + 1).padStart(2, '0')} / {project.kind}</p>
        <h3 id={`${project.id}-title`}>{project.name}</h3>
        <p className="project-role">{project.role}</p>
      </div>
      <div className="project-links">{project.links.map(link => <a key={link.href} className="button secondary small" href={link.href} aria-label={`${link.label}: ${project.name}`} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={14} /></a>)}</div>
    </header>

    <div className="project-body">
      <div className="project-story">
        <h4>The problem</h4>
        <p className="project-problem">{project.problem}</p>
        {project.figures.length > 0 && <dl className="figures">{project.figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd>{figure.value}</dd></div>)}</dl>}
        <h4>Result</h4>
        <ul className="bullets">{project.result.map(line => <li key={line}>{line}</li>)}</ul>
        <h4>Tech stack</h4>
        <ul className="chips">{project.stack.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul>
      </div>
      {project.shot
        ? <ProjectShot name={project.name} {...project.shot} />
        : <div className="project-path"><h4>How it works</h4>{flow}</div>}
    </div>

    {project.shot && <div className="project-flow"><h4>How it works</h4>{flow}</div>}
  </article>;
}
