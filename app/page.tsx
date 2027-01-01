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
import { Lab } from './components/lab';
import { Navigation } from './components/navigation';
import { OrganizationMark } from './components/organization-mark';
import { PageControls } from './components/page-controls';
import { ProjectFilters } from './components/project-filters';
import { Record } from './components/record';
import { Research } from './components/research';
import { SkillExplorer, type SkillUse } from './components/skill-explorer';
import { TechMarquee } from './components/tech-marquee';
import { Work } from './components/work';
import { approvedPhotos, type PhotoCategory } from './content/photos';
import { about, achievements, education, experience, hackathons, highlights, leadership, marqueeRows, projects, resume, skillGroups, socials } from './data';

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

function SectionHeading({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return <div className="section-heading">
    <p className="eyebrow">{label}</p>
    <h2>{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
  </div>;
}

/** Approved photographs beside the section they belong to. Renders nothing until there are some. */
function SectionPhotos({ categories }: { categories: PhotoCategory[] }) {
  const found = approvedPhotos.filter(photo => categories.includes(photo.category)).slice(0, 6);
  if (!found.length) return null;
  return <ul className="section-photos">{found.map(photo => <li key={photo.id}><a href="#journey"><Image src={photo.thumb} width={photo.width} height={photo.height} alt={photo.alt} sizes="160px" /></a></li>)}</ul>;
}

/** Where in its year an internship fell. The dates beside it say the same in words. */
function MonthStrip({ from, to, year }: { from: number; to: number; year: number }) {
  return <div className="month-strip" aria-hidden="true">
    {Array.from({ length: 12 }, (_, index) => <span key={index} data-on={index + 1 >= from && index + 1 <= to || undefined}>{'JFMAMJJASOND'[index]}</span>)}
    <b>{year}</b>
  </div>;
}

export default function Home() {
  // Suspense boundaries let React hydrate section by section and respond in between.
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <PageControls />
    <main id="main">
      <section id="home" className="hero">
        <HeroGlow />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="availability"><span aria-hidden="true" /> Open to opportunities</p>
            <h1>Bhavya <em>Chauhan</em></h1>
            <p className="hero-role">Software Engineer <i aria-hidden="true">/</i> AI/ML Engineer <i aria-hidden="true">/</i> Researcher</p>
            <HeroLens />
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore projects <ArrowRight size={16} aria-hidden="true" /></a>
              <DocumentPreview title="Bhavya Chauhan" document={resume} variant="button" openOn="portfolio:resume" />
              <a className="button secondary" href="#contact">Contact me</a>
            </div>
            <div className="hero-links">
              <a href={socials.github} {...external}><Github size={17} aria-hidden="true" /> GitHub</a>
              <a href={socials.linkedin} {...external}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
              <a href="/Bhavya-Chauhan-Resume.pdf" download><Download size={17} aria-hidden="true" /> Resume PDF</a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-plate">
              <Image src="/portrait/bhavya-chauhan.jpg" width={319} height={343} alt="Bhavya Chauhan smiling, in a dark suit and a blue striped tie against a yellow wall" priority sizes="(max-width: 900px) 260px, 340px" />
              <p className="portrait-rail" aria-hidden="true">New Delhi and Jaipur, India</p>
            </div>
            <figcaption><strong>Manipal University Jaipur</strong><span>Computer and Communication Engineering, class of 2027</span></figcaption>
          </figure>
        </div>
        <ul className="wrap ledger" aria-label="Highlights">{highlights.map(item => <li key={item.label}>
          <a href={`#${item.id}`}><strong>{item.value}</strong><b>{item.label}</b><span>{item.detail}</span></a>
        </li>)}</ul>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} aria-hidden="true" /> Scroll to my story</a>
      </section>

      <Suspense><TechMarquee rows={marqueeRows} /></Suspense>

      <section id="about" className="wrap section about">
        <p className="eyebrow">About</p>
        <div>
          <h2>{about.lead}</h2>
          <details className="disclosure story">
            <summary>Read the longer story <ChevronDown size={16} aria-hidden="true" /></summary>
            <ol className="chapters">{about.chapters.map(chapter => <li key={chapter.title}><span>{chapter.when}</span><div><h3>{chapter.title}</h3><p>{chapter.text}</p></div></li>)}</ol>
            <p className="story-end">{about.alongside}</p>
          </details>
          <Record />
        </div>
      </section>

      <section id="projects" className="section">
        <div className="wrap">
          <SectionHeading label="Selected work" title="Built to solve something" intro="Three projects, each with its problem, result, limits and a full case study." />
          <ProjectFilters />
          <Suspense><Defer section="projects"><Work /></Defer></Suspense>
        </div>
      </section>

      <section id="lab" className="section night">
        <div className="wrap">
          <SectionHeading label="Engineering Lab" title="Try the ideas" intro="Small, honest models of how each project works, running on invented sample data." />
          <Suspense><Defer section="lab"><Lab /></Defer></Suspense>
        </div>
      </section>

      <section id="research" className="section">
        <div className="wrap">
          <SectionHeading label="Research and innovation" title="On the record" intro="A published patent application and an IEEE conference paper." />
          <Suspense><Defer section="research"><Research /></Defer></Suspense>
        </div>
      </section>

      <section id="experience" className="wrap section">
        <SectionHeading label="Professional experience" title="Where I have worked" />
        <ol className="timeline">{experience.map(job => <li key={job.company}>
          <div className="timeline-meta">
            <OrganizationMark organization={job.organization} />
            <div><p>{job.dates}</p><span>{job.location}</span></div>
          </div>
          <article className="card">
            <h3>{job.role}</h3>
            <p className="company">{job.company}</p>
            <MonthStrip from={job.months[0]} to={job.months[1]} year={job.months[2]} />
            <ul className="bullets">{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            <ul className="tags" aria-label="Technologies used">{job.tech.map(item => <li key={item}>{item}</li>)}</ul>
            <CertificatePreview title={`${job.company} internship`} href={job.certificate} />
          </article>
        </li>)}</ol>
        <SectionPhotos categories={['Internships']} />
      </section>

      <section id="leadership" className="section band">
        <div className="wrap">
          <SectionHeading label="Beyond the code" title="Leading with others" />
          <div className="leadership-grid">{leadership.map(item => <article key={item.place} className="card">
            <OrganizationMark organization={item.organization} />
            <h3>{item.role}</h3>
            <p className="company">{item.place}</p>
            <p>{item.detail}</p>
          </article>)}</div>
          <SectionPhotos categories={['IAESTE', 'University']} />
        </div>
      </section>

      <section id="achievements" className="wrap section">
        <SectionHeading label="Awards and certifications" title="Hall of achievements" />
        <ol className="podiums">{hackathons.map(item => <li key={item.title}>
          <span className="podium-place">{item.place}</span>
          <div className="podium-what"><h3>{item.title}</h3><p>{item.event}</p></div>
          <p className="podium-detail"><strong>{item.when}</strong>{item.detail}</p>
          <div className="podium-proof">
            {item.certificate && <CertificatePreview title={item.title} href={item.certificate} />}
            {item.post && <a className="text-link" href={item.post} aria-label={`LinkedIn post: ${item.title}`} {...external}>LinkedIn post <ArrowUpRight size={14} aria-hidden="true" /></a>}
          </div>
        </li>)}</ol>
        <ul className="award-list">{achievements.map(item => <li key={item.title}>
          <span className="award-key">{item.key}</span>
          <div><h3>{item.title}</h3><p>{item.detail}</p></div>
          {item.certificate
            ? <CertificatePreview title={item.title} href={item.href} />
            : <a className="text-link" href={item.href} aria-label={`View proof: ${item.title}`} {...external}>View proof <ArrowUpRight size={14} aria-hidden="true" /></a>}
        </li>)}</ul>
        <SectionPhotos categories={['Hackathons', 'Awards']} />
      </section>

      {approvedPhotos.length > 0 && <section id="journey" className="wrap section">
        <SectionHeading label="Moments" title="The journey in frames" />
        <Journey photos={approvedPhotos} />
      </section>}

      <section id="education" className="wrap section">
        <SectionHeading label="Education" title="Where I learned" />
        <div className="university">
          <OrganizationMark organization="manipal" />
          <div>
            <h3>{education[0].school}</h3>
            <p>{education[0].course}, {education[0].years}</p>
            <ul className="tags">
              <li><a href="#research">Research: patent application and IEEE paper</a></li>
              <li><a href="#leadership">Student Research Forum and placements</a></li>
              <li><a href="#achievements">Student Excellence Award, 3 times</a></li>
            </ul>
          </div>
          <strong>{education[0].score}</strong>
        </div>
        <ol className="education-list">{education.slice(1).map(item => <li key={item.school}>
          <span className="years">{item.years}</span>
          <div><h3>{item.school}</h3><p>{item.course}</p></div>
          <strong>{item.score}</strong>
        </li>)}</ol>
      </section>

      <section id="stack" className="section band">
        <div className="wrap">
          <SectionHeading label="Toolkit" title="What I work with" />
          <Suspense><Defer section="stack"><SkillExplorer groups={skillGroups} uses={skillUses} /></Defer></Suspense>
        </div>
      </section>

      <section id="activity" className="wrap section">
        <SectionHeading label="Open source and practice" title="On GitHub" />
        <Suspense><Defer section="activity"><GithubActivity /></Defer></Suspense>
      </section>

      <section id="contact" className="section contact-section">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s build<br />something <em>real.</em></h2>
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
