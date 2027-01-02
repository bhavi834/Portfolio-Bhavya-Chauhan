import Image from 'next/image';
import { ArrowRight, ArrowUpRight, FlaskConical } from 'lucide-react';
import { projects, type Project } from '../data';
import { CopyButton } from './copy-button';
import { ProjectPoster } from './project-poster';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function ProjectLinks({ project }: { project: Project }) {
  return <>{project.links.map(link => <a key={link.href} className="text-link" href={link.href} aria-label={`${link.label}: ${project.name}`} {...external}>{link.label} <ArrowUpRight size={14} aria-hidden="true" /></a>)}</>;
}

/** One compact card per project. The first runs the full width; the detail lives on its own page. */
export function Work() {
  return <div className="projects">{projects.map(project => {
    const shot = project.shots[0];
    const page = `/projects/${project.id}`;
    return <article key={project.id} id={`project-${project.id}`} className={`tile project tone-${project.id}`} aria-labelledby={`${project.id}-title`}>
      <a className="project-shot" href={page} tabIndex={-1} aria-hidden="true">
        {shot ? <Image src={shot.src} width={shot.width} height={shot.height} alt="" sizes="(max-width: 900px) 94vw, 640px" /> : <ProjectPoster project={project} />}
      </a>
      <div className="project-text">
        <header className="tile-head">
          {project.logo && <span className="project-logo"><Image src={project.logo} width={30} height={30} alt="" /></span>}
          <div><h3 id={`${project.id}-title`}>{project.name}</h3><p>{project.kind}</p></div>
        </header>
        <p>{project.summary}</p>
        <p className="tile-text"><b>{project.role}.</b> {project.mine}</p>
        {project.figures.length > 0 && <dl className="figures">{project.figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd>{figure.value}</dd></div>)}</dl>}
        <ul className="tags" aria-label={`${project.name} core technologies`}>{project.stack.slice(0, 5).map(skill => <li key={skill.name}>{skill.name}</li>)}</ul>
        <footer className="tile-actions">
          <a className="button primary small" href={page}>Case study<span className="sr-only">: {project.name}</span> <ArrowRight size={14} aria-hidden="true" /></a>
          <a className="button secondary small" href={`${page}#demo`}>Try it<span className="sr-only">: {project.name} demonstration</span> <FlaskConical size={14} aria-hidden="true" /></a>
          <ProjectLinks project={project} />
          <CopyButton value={page} label={`Share: copy link to ${project.name}`} />
        </footer>
      </div>
    </article>;
  })}</div>;
}
