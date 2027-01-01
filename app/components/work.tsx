import Image from 'next/image';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { projects, type Project } from '../data';
import { ArchitectureDiagram } from './architecture-diagram';
import { CopyButton } from './copy-button';
import { DemoButton } from './demo-button';
import { ProjectGallery } from './project-gallery';
import { SkillChip } from './tech';

export function ProjectLinks({ project }: { project: Project }) {
  return <>{project.links.map(link => <a key={link.href} className="button secondary small" href={link.href} aria-label={`${link.label}: ${project.name}`} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={14} aria-hidden="true" /></a>)}
    <CopyButton value={`/projects/${project.id}`} label={`Share: copy link to ${project.name}`} text="Share" /></>;
}

/** Each project gets its own spread. The stylesheet gives each one a different composition. */
export function Work() {
  return <div id="project-list" className="project-list">{projects.map((project, index) =>
    <article key={project.id} id={`project-${project.id}`} className={`project spread tone-${project.id}`} data-tags={project.tags.join(' ')} aria-labelledby={`${project.id}-title`}>
      <header className="spread-head">
        <p className="spread-index"><span>{String(index + 1).padStart(2, '0')}</span>{project.kind}</p>
        <h3 id={`${project.id}-title`}>
          {project.logo && <span className="project-logo"><Image src={project.logo} width={34} height={34} alt="" /></span>}
          {project.name}
        </h3>
        <p className="spread-summary">{project.summary}</p>
      </header>

      <div className="spread-visual">
        {project.shots.length > 0
          ? <ProjectGallery name={project.name} shots={project.shots} />
          // No screenshots are published for professional work, so the workflow is the picture.
          : <ol className="ticket" aria-label={`${project.name} order workflow`}>{project.steps.map((step, at) => <li key={step.title}>
            <span aria-hidden="true">{String(at + 1).padStart(2, '0')}</span><strong>{step.title}</strong><p>{step.detail}</p>
          </li>)}</ol>}
      </div>

      <div className="spread-body">
        {project.figures.length > 0 && <dl className="figures">{project.figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd>{figure.value}</dd></div>)}</dl>}
        <p className="project-role">{project.role}</p>
        <ul className="bullets">{project.result.map(line => <li key={line}>{line}</li>)}</ul>
        <details className="disclosure">
          <summary>Problem, solution and my part <ChevronDown size={16} aria-hidden="true" /></summary>
          <div className="brief">
            <h4>Problem</h4><p>{project.problem}</p>
            <h4>Solution</h4><p>{project.solution}</p>
            <h4>My contribution</h4><ul className="bullets">{project.contributions.map(line => <li key={line}>{line}</li>)}</ul>
          </div>
        </details>
        <ul className="chips" aria-label={`${project.name} tech stack`}>{project.stack.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul>
        <div className="project-links">
          <a className="button primary small" href={`/projects/${project.id}`}>{project.name} case study <ArrowRight size={14} aria-hidden="true" /></a>
          <DemoButton id={project.id} name={project.name} />
          <ProjectLinks project={project} />
        </div>
      </div>

      <details className="disclosure spread-inside">
        <summary>Inside {project.name}: architecture, decisions and limits <ChevronDown size={16} aria-hidden="true" /></summary>
        <ArchitectureDiagram name={project.name} stages={project.architecture} />
        <div className="inside-notes">
          <div><h4>Decisions</h4><dl>{project.study.decisions.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}</dl></div>
          <div><h4>Limits</h4><ul className="bullets">{project.study.limits.map(line => <li key={line}>{line}</li>)}</ul></div>
        </div>
      </details>
    </article>)}</div>;
}
