import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ArchitectureDiagram } from '../../components/architecture-diagram';
import { ProjectDemo } from '../../components/project-demo';
import { Footer } from '../../components/footer';
import { Navigation } from '../../components/navigation';
import { CertificatePreview } from '../../components/certificate-preview';
import { ProjectGallery } from '../../components/project-gallery';
import { ProjectPoster } from '../../components/project-poster';
import { SkillChip } from '../../components/tech';
import { ProjectLinks } from '../../components/work';
import { hackathons, projects } from '../../data';
import { siteOrigin } from '../../lib/site';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(project => ({ id: project.id }));
const find = async (params: Props['params']) => { const { id } = await params; return projects.find(project => project.id === id) ?? notFound(); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  const title = `${project.name}: ${project.kind} | Bhavya Chauhan`;
  return { title, description: project.summary, alternates: { canonical: `/projects/${project.id}` }, openGraph: { title, description: project.summary, url: `/projects/${project.id}`, type: 'article', images: ['/opengraph-image'] } };
}

export default async function ProjectPage({ params }: Props) {
  const project = await find(params);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const award = project.id === 'alertlens' ? hackathons.find(item => item.title.startsWith('HPE')) : undefined;
  const data = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: project.name, description: project.summary, url: new URL(`/projects/${project.id}`, siteOrigin).href, keywords: project.stack.map(skill => skill.name).join(', '), creator: { '@type': 'Person', name: 'Bhavya Chauhan', url: siteOrigin } };

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation home={false} />
    <main id="main" className={`case tone-${project.id}`}>
      <header className="wrap case-head">
        <a className="text-link" href={`/#project-${project.id}`}><ArrowLeft size={14} aria-hidden="true" /> All work</a>
        <p className="eyebrow">{project.kind}</p>
        <h1>{project.logo && <span className="project-logo"><Image src={project.logo} width={34} height={34} alt="" /></span>}{project.name}</h1>
        <p className="case-lead">{project.summary}</p>
        <div className="project-links"><ProjectLinks project={project} />
          <a className="button secondary small" href="#demo">Try the demonstration</a>
          <a className="button secondary small" href="#architecture">Architecture</a></div>
      </header>

      <div className="wrap case-visual">{project.shots.length > 0 ? <ProjectGallery name={project.name} shots={project.shots} /> : <ProjectPoster project={project} />}</div>

      <div className="wrap case-grid">
        <section><h2>Problem</h2><p>{project.problem}</p></section>
        <section><h2>Solution</h2><p>{project.solution}</p></section>
        <section><h2>My contribution</h2><p className="project-role">{project.role}</p><ul className="bullets">{project.contributions.map(line => <li key={line}>{line}</li>)}</ul></section>
        <section><h2>Results</h2>
          {project.figures.length > 0 && <dl className="figures">{project.figures.map(figure => <div key={figure.label}><dt>{figure.label}</dt><dd>{figure.value}</dd></div>)}</dl>}
          <ul className="bullets">{project.result.map(line => <li key={line}>{line}</li>)}</ul>
          {award?.certificate && <CertificatePreview title={award.title} document={award.certificate} />}
        </section>
        {project.offers && <section className="case-wide"><h2>What the product offers</h2><ul className="chips">{project.offers.map(item => <li key={item} className="chip">{item}</li>)}</ul><p className="project-role">As described on the public site. My own part is listed under My contribution.</p></section>}
        <section className="case-wide" id="demo"><h2>Try it</h2><ProjectDemo id={project.id} /></section>
        <section className="case-wide" id="architecture"><h2>Architecture</h2><ArchitectureDiagram name={project.name} stages={project.architecture} /></section>
        <section className="case-wide"><h2>Engineering decisions</h2><ul className="decisions">{project.study.decisions.map(item => <li key={item.title}><strong>{item.title}</strong><p>{item.detail}</p></li>)}</ul></section>
        <section><h2>Known limitations</h2><ul className="bullets">{project.study.limits.map(line => <li key={line}>{line}</li>)}</ul></section>
        <section><h2>Technology</h2><ul className="chips">{project.stack.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul></section>
      </div>

      <a className="wrap case-next" href={`/projects/${next.id}`}><span>Next case study</span>{next.name}<ArrowRight aria-hidden="true" /></a>
    </main>
    <Footer home={false} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  </>;
}
