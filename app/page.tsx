import Image from 'next/image';
import { Suspense } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Download, Github, Linkedin } from 'lucide-react';
import { CertificatePreview } from './components/certificate-preview';
import { ContactForm } from './components/contact-form';
import { CopyButton } from './components/copy-button';
import { Defer } from './components/defer';
import { DocumentPreview } from './components/document-preview';
import { Footer } from './components/footer';
import { GithubActivity } from './components/github-activity';
import { HeroGlow } from './components/hero-glow';
import { HeroLens } from './components/hero-lens';
import { Journey } from './components/journey';
import { Navigation } from './components/navigation';
import { OrganizationMark } from './components/organization-mark';
import { PageControls } from './components/page-controls';
import { Record } from './components/record';
import { Research } from './components/research';
import { SkillExplorer, type SkillUse } from './components/skill-explorer';
import { Work } from './components/work';
import { approvedPhotos, type PhotoCategory } from './content/photos';
import { about, achievements, certifications, education, experience, hackathons, highlights, leadership, projects, resume, skillGroups, socials } from './data';

const external = { target: '_blank', rel: 'noopener noreferrer' };

// Where each skill shows up on this page: project stacks, and internship descriptions that name it.
const skillUses = Object.fromEntries(skillGroups.flatMap(group => group.skills).flatMap(({ name }) => {
  const named = new RegExp(`(?<![\\w+])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w+])`);
  const found: SkillUse[] = [
    ...projects.filter(project => project.stack.some(skill => skill.name === name || skill.name.split(' / ').includes(name))).map(project => ({ label: project.name, href: `#project-${project.id}` })),
    ...experience.filter(job => job.tech.includes(name) || job.points.some(point => named.test(point))).map(job => ({ label: `${job.company} internship`, href: '#experience' })),
  ];
  return found.length ? [[name, found]] : [];
}));

function SectionHeading({ label, title }: { label: string; title: string }) {
  return <div className="section-heading">
    <p className="eyebrow">{label}</p>
    <h2>{title}</h2>
  </div>;
}

/** Approved photographs beside the section they belong to. Renders nothing until there are some. */
function SectionPhotos({ categories }: { categories: PhotoCategory[] }) {
  const found = approvedPhotos.filter(photo => categories.includes(photo.category)).slice(0, 6);
  if (!found.length) return null;
  return <ul className="section-photos">{found.map(photo => <li key={photo.id}><a href="#journey"><Image src={photo.thumb} width={photo.width} height={photo.height} alt={photo.alt} sizes="160px" /></a></li>)}</ul>;
}

export default function Home() {
  const school = education[0];
  // Suspense boundaries let React hydrate section by section and respond in between.
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <PageControls />
    <main id="main">
      <section id="home" className="hero">
        <HeroGlow />
        <div className="wrap cover">
          <p className="availability"><span aria-hidden="true" /> Open to opportunities</p>
          <h1><span>Bhavya </span><em>Chauhan</em></h1>
          <figure className="portrait">
            <div className="portrait-plate">
              <Image src="/portrait/bhavya-chauhan-2026.jpg" width={567} height={616} alt="Bhavya Chauhan smiling, in a dark suit, white shirt and blue striped tie" priority sizes="(max-width: 800px) 220px, 280px" />
            </div>
            <figcaption><strong>Manipal University Jaipur</strong><span>Computer and Communication Engineering, 2027</span></figcaption>
          </figure>
          <div className="hero-copy">
            <p className="hero-role">Software Engineer <i aria-hidden="true">/</i> AI/ML Engineer <i aria-hidden="true">/</i> Researcher</p>
            <HeroLens />
            <div className="hero-actions">
              <a className="button primary" href="#experience">View experience <ArrowRight size={16} aria-hidden="true" /></a>
              <DocumentPreview title="Bhavya Chauhan" document={resume} variant="button" openOn="portfolio:resume" />
              <a className="button secondary" href="#contact">Contact me</a>
            </div>
            <div className="hero-links">
              <a href={socials.github} {...external}><Github size={17} aria-hidden="true" /> GitHub</a>
              <a href={socials.linkedin} {...external}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
              <a href="/Bhavya-Chauhan-Resume.pdf" download><Download size={17} aria-hidden="true" /> Resume PDF</a>
            </div>
          </div>
          <ul className="ledger" aria-label="Highlights">{highlights.map(item => <li key={item.label}>
            <a href={`#${item.id}`}><strong>{item.value}</strong><b>{item.label}</b><span>{item.detail}</span></a>
          </li>)}</ul>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} aria-hidden="true" /> About me</a>
      </section>

      <section id="about" className="wrap section about">
        <SectionHeading label="About me" title="Engineer by training, builder by habit" />
        <div>
          <p className="about-lead">{about.lead}</p>
          <details className="disclosure">
            <summary>Leadership, research and a dated record <ChevronDown size={16} aria-hidden="true" /></summary>
            <p>{about.alongside}</p>
            <Record />
          </details>
        </div>
      </section>

      <section id="experience" className="section band">
        <div className="wrap">
          <SectionHeading label="Work experience" title="Where I have worked" />
          <ol className="jobs">{experience.map(job => <li key={job.company} className="tile">
            <header className="tile-head">
              <OrganizationMark organization={job.organization} />
              <div><h3>{job.company}</h3><p>{job.role}</p></div>
            </header>
            <p className="meta"><span>{job.dates}</span><span>{job.location}</span></p>
            <ul className="bullets">{job.points.slice(0, 2).map(point => <li key={point}>{point}</li>)}</ul>
            {job.points.length > 2 && <details className="disclosure">
              <summary>More of the work <ChevronDown size={16} aria-hidden="true" /></summary>
              <ul className="bullets">{job.points.slice(2).map(point => <li key={point}>{point}</li>)}</ul>
            </details>}
            <ul className="tags" aria-label="Technologies used">{job.tech.map(item => <li key={item}>{item}</li>)}</ul>
            <footer className="tile-actions">
              <CertificatePreview title={`${job.company} internship`} document={job.certificate} />
              <a className="text-link" href={job.website} aria-label={`Company website: ${job.company}`} {...external}>Company website <ArrowUpRight size={14} aria-hidden="true" /></a>
            </footer>
          </li>)}</ol>
          <SectionPhotos categories={['Internships']} />
        </div>
      </section>

      <section id="projects" className="wrap section">
        <SectionHeading label="Featured projects" title="Built to solve something" />
        <Work />
      </section>

      <section id="stack" className="section band">
        <div className="wrap">
          <SectionHeading label="Technical skills" title="What I work with" />
          <Suspense><Defer section="stack"><SkillExplorer groups={skillGroups} uses={skillUses} /></Defer></Suspense>
        </div>
      </section>

      <section id="research" className="wrap section">
        <SectionHeading label="Research and innovation" title="On the record" />
        <Suspense><Defer section="research"><Research /></Defer></Suspense>
      </section>

      <section id="leadership" className="section band">
        <div className="wrap">
          <SectionHeading label="Leadership" title="Leading with others" />
          <div className="leadership-grid">{leadership.map(item => <article key={item.place} className="tile">
            <OrganizationMark organization={item.organization} />
            <h3>{item.role}</h3>
            <p className="company">{item.place}</p>
            <p>{item.detail}</p>
          </article>)}</div>
          <SectionPhotos categories={['IAESTE', 'University']} />
        </div>
      </section>

      <section id="achievements" className="wrap section">
        <SectionHeading label="Achievements and certifications" title="Earned along the way" />
        <ol className="awards">
          {hackathons.map(item => <li key={item.title} className="tile">
            <p className="award-key">{item.place}</p>
            <h3>{item.title}</h3>
            <p className="meta"><span>{item.when}</span><span>{item.event}</span></p>
            <p className="tile-text">{item.detail}</p>
            <footer className="tile-actions">
              {item.certificate && <CertificatePreview title={item.title} document={item.certificate} />}
              {item.post && <a className="text-link" href={item.post} aria-label={`LinkedIn post: ${item.title}`} {...external}>LinkedIn post <ArrowUpRight size={14} aria-hidden="true" /></a>}
            </footer>
          </li>)}
          {achievements.map(item => <li key={item.title} className="tile">
            <p className="award-key">{item.key}</p>
            <h3>{item.title}</h3>
            <p className="tile-text">{item.detail}</p>
            <footer className="tile-actions"><CertificatePreview title={item.title} document={item.certificate} /></footer>
          </li>)}
        </ol>
        <details className="disclosure collection">
          <summary>Professional certifications ({certifications.length} collections) <ChevronDown size={16} aria-hidden="true" /></summary>
          <ul>{certifications.map(item => <li key={item.title}>
            <span><b>{item.title}</b> {item.detail}</span>
            <a className="text-link" href={item.href} aria-label={`View certificates: ${item.title}`} {...external}>View <ArrowUpRight size={14} aria-hidden="true" /></a>
          </li>)}</ul>
        </details>
        <SectionPhotos categories={['Hackathons', 'Awards']} />
      </section>

      <section id="education" className="section band">
        <div className="wrap">
          <SectionHeading label="Education" title="Where I learned" />
          <div className="tile university">
            <OrganizationMark organization="manipal" />
            <div>
              <h3>{school.school}</h3>
              <p>{school.course}</p>
              <p className="meta"><span>{school.years}</span><span>{school.score}</span></p>
            </div>
          </div>
          <details className="disclosure collection">
            <summary>School education <ChevronDown size={16} aria-hidden="true" /></summary>
            <ul>{education.slice(1).map(item => <li key={item.school}><span><b>{item.school}</b> {item.course}, {item.years}</span><strong>{item.score}</strong></li>)}</ul>
          </details>
        </div>
      </section>

      {approvedPhotos.length > 0 && <section id="journey" className="wrap section">
        <SectionHeading label="Beyond the code" title="Moments that matter" />
        <Journey photos={approvedPhotos} />
      </section>}

      <section id="activity" className="wrap section">
        <SectionHeading label="GitHub activity" title="What I have been building" />
        <Suspense><Defer section="activity"><GithubActivity /></Defer></Suspense>
      </section>

      <section id="contact" className="section contact-section">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s build something <em>real.</em></h2>
            <p className="section-intro">I am open to opportunities. Write about a role, a collaboration or something you are building.</p>
            <div className="email-row">
              <a className="email-link" href={`mailto:${socials.email}`}>{socials.email}<ArrowUpRight size={17} aria-hidden="true" /></a>
              <CopyButton value={socials.email} label="Copy email address" />
            </div>
            <div className="contact-socials">
              <a href={socials.linkedin} {...external}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
              <a href={socials.github} {...external}><Github size={17} aria-hidden="true" /> GitHub</a>
              <a href="/Bhavya-Chauhan-Resume.pdf" download><Download size={17} aria-hidden="true" /> Resume</a>
            </div>
          </div>
          <Suspense><Defer section="contact"><ContactForm configured={Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL)} /></Defer></Suspense>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
