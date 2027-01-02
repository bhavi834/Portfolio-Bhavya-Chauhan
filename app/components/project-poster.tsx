import type { Project } from '../data';

/** Stands in for screenshots where none may be published: the project in words, from its public site. */
export function ProjectPoster({ project }: { project: Project }) {
  return <div className="project-poster">
    <p>{project.links[0]?.href.replace(/^https:\/\/|\/$/g, '')}</p>
    <strong>{project.name}</strong>
    {project.offers && <ul>{project.offers.map(item => <li key={item}>{item}</li>)}</ul>}
  </div>;
}
