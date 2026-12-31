import { ArrowUpRight, ChevronDown, Download, Github, Linkedin } from 'lucide-react';
import { ContactForm } from './components/contact-form';
import { TechMarquee } from './components/tech-marquee';
import { Navigation } from './components/navigation';
import { OrganizationMark } from './components/organization-mark';
import { ProjectShowcase } from './components/project-showcase';
import { CopyButton } from './components/copy-button';
import { Research } from './components/research';
import { GithubActivity } from './components/github-activity';
import { PageControls } from './components/page-controls';
import { DocumentPreview } from './components/document-preview';
import { ProjectFilters } from './components/project-filters';
import { SkillExplorer, type SkillUse } from './components/skill-explorer';
import { HeroGlow } from './components/hero-glow';
import { achievements, education, experience, highlights, leadership, marqueeRows, projects, resume, skillGroups, socials, stats } from './data';

const external = { target: '_blank', rel: 'noopener noreferrer' };

// Where each skill shows up on this page: project stacks, and internship descriptions that name it.
const skillUses = Object.fromEntries(skillGroups.flatMap(group => group.skills).flatMap(({ name }) => {
  const named = new RegExp(`(?<![\\w+])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w+])`);
  const found: SkillUse[] = [
    ...projects.filter(project => project.stack.some(skill => skill.name === name || skill.name.split(' / ').includes(name))).map(project => ({ label: project.name, href: `#project-${project.id}` })),
    ...experience.filter(job => job.points.some(point => named.test(point))).map(job => ({ label: `${job.company} internship`, href: '#experience' })),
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

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation />
    <PageControls />
    <main id="main">
      <section id="home" className="hero">
        <HeroGlow />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="availability"><span /> Open to opportunities</p>
            <h1>Bhavya <span>Chauhan</span></h1>
            <p className="hero-role">Software Developer &amp; AI/ML Engineer</p>
            <p className="hero-description">I build full-stack web applications and AI systems, from alert correlation to safety detection. Studying at Manipal University Jaipur, based in New Delhi.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View projects <ArrowUpRight size={17} /></a>
              <a className="button secondary" href="/Bhavya-Chauhan-Resume.pdf" download>Resume <Download size={16} /></a>
              <DocumentPreview title="Bhavya Chauhan" document={resume} variant="button" openOn="portfolio:resume" />
              <a className="button secondary" href={socials.github} {...external}><Github size={17} /> GitHub</a>
              <a className="button secondary" href={socials.linkedin} {...external}><Linkedin size={17} /> LinkedIn</a>
            </div>
            <ul className="proof" aria-label="Research and experience">
              <li><a href="#patent">Published patent application</a></li>
              <li><a href="#ieee-paper">IEEE conference paper</a></li>
              <li><a href="#experience">{experience.length} internships</a></li>
            </ul>
          </div>
          <aside className="hero-index" aria-label="Selected work">
            <p>Selected work</p>
            <ul className="highlights">{highlights.map(item => <li key={item.id}>
              <a href={`#${item.id}`}><strong>{item.value}</strong><span><b>{item.name}</b>{item.text}</span><ArrowUpRight size={16} aria-hidden="true" /></a>
            </li>)}</ul>
          </aside>
        </div>
        <TechMarquee rows={marqueeRows} />
      </section>

      <section id="stats" className="wrap stats" aria-label="Highlights">
        <ul className="bento">
          <li className="tile tile-prize"><a href="#achievements"><strong>{stats[1].value}</strong><b>{stats[1].label}</b><span>{stats[1].detail}</span></a></li>
          <li className="tile tile-work"><a href="#experience"><strong>{stats[0].value}</strong><b>{stats[0].label}</b><span>{stats[0].detail}</span>
            <span className="tile-marks">{experience.map(job => <OrganizationMark key={job.company} organization={job.organization} />)}</span></a></li>
          <li className="tile tile-research"><b>Research</b><a href="#patent">Published patent application <ArrowUpRight size={15} aria-hidden="true" /></a><a href="#ieee-paper">IEEE conference paper <ArrowUpRight size={15} aria-hidden="true" /></a></li>
          {stats.slice(2, 4).map(stat => <li key={stat.label} className="tile"><a href={stat.value === '3×' ? '#achievements' : '#leadership'}><strong>{stat.value}</strong><b>{stat.label}</b><span>{stat.detail}</span></a></li>)}
          {/* The bar is the same number drawn out of ten. */}
          <li className="tile tile-score"><a href="#education"><strong>{stats[4].value}</strong><b>{stats[4].label}</b><span>{stats[4].detail}</span><i aria-hidden="true" /></a></li>
        </ul>
      </section>

      <section id="activity" className="wrap section">
        <SectionHeading label="Open source and practice" title="On GitHub" />
        <GithubActivity />
      </section>

      <section id="projects" className="wrap section">
        <SectionHeading label="What I have built" title="Projects" intro="The problem, the result and a preview you can click through." />
        <ProjectFilters />
        <div id="project-list" className="project-list">{projects.map((project, index) => <ProjectShowcase key={project.id} project={project} index={index} />)}</div>
      </section>

      <section id="research" className="section band">
        <div className="wrap">
        <SectionHeading label="Patent and publication" title="Research &amp; Publications" />
        <Research />
        </div>
      </section>

      <section id="experience" className="wrap section">
        <SectionHeading label="Where I have worked" title="Journey" />
        <ol className="timeline">{experience.map(job => <li key={job.company}>
          <div className="timeline-meta">
            <OrganizationMark organization={job.organization} />
            <div><p>{job.dates}</p><span>{job.location}</span></div>
          </div>
          <article className="card">
            <h3>{job.role}</h3>
            <p className="company">{job.company}</p>
            <ul className="bullets">{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            <a className="text-link" href={job.certificate} aria-label={`${job.company} internship certificate`} {...external}>Certificate <ArrowUpRight size={14} /></a>
          </article>
        </li>)}</ol>
      </section>

      <section id="stack" className="section band">
        <div className="wrap">
        <SectionHeading label="Tools I use" title="Toolkit" />
        <SkillExplorer groups={skillGroups} uses={skillUses} />
        </div>
      </section>

      <section id="achievements" className="wrap section">
        <SectionHeading label="Awards and certifications" title="Awards" />
        {/* The first two entries are the hackathon placings, shown larger than the certificates. */}
        {[{ name: 'award-feature', items: achievements.slice(0, 2) }, { name: 'award-list', items: achievements.slice(2) }].map(group => <ul key={group.name} className={group.name}>{group.items.map(item => <li key={item.title}>
          <span className="award-key">{item.key}</span>
          <div><h3>{item.title}</h3><p>{item.detail}</p></div>
          <a className="text-link" href={item.href} aria-label={`View proof: ${item.title}`} {...external}>View <ArrowUpRight size={14} /></a>
        </li>)}</ul>)}
      </section>

      <section id="leadership" className="wrap section">
        <SectionHeading label="Beyond the code" title="Leadership" />
        <div className="leadership-grid">{leadership.map(item => <article key={item.place} className="card">
          <OrganizationMark organization={item.organization} />
          <h3>{item.role}</h3>
          <p className="company">{item.place}</p>
          {item.detail && <details className="disclosure">
            <summary>Responsibilities <ChevronDown size={15} aria-hidden="true" /></summary>
            <p>{item.detail}</p>
          </details>}
        </article>)}</div>
      </section>

      <section id="education" className="wrap section">
        <SectionHeading label="Where I studied" title="Education" />
        <ol className="education-list">{education.map(item => <li key={item.school}>
          <span className="years">{item.years}</span>
          <div><h3>{item.school}</h3><p>{item.course}</p></div>
          <strong>{item.score}</strong>
        </li>)}</ol>
      </section>

      <section id="contact" className="section contact-section">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s<br />talk.</h2>
            <p className="section-intro">For a role, a collaboration or a conversation about something you&apos;re building, send me a message.</p>
            <div className="email-row">
              <a className="email-link" href={`mailto:${socials.email}`}>{socials.email}<ArrowUpRight size={17} /></a>
              <CopyButton value={socials.email} label="Copy email address" />
            </div>
            <div className="contact-socials">
              <a href={socials.linkedin} {...external}><Linkedin size={17} /> LinkedIn</a>
              <a href={socials.github} {...external}><Github size={17} /> GitHub</a>
            </div>
          </div>
          <ContactForm configured={Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL)} />
        </div>
      </section>
    </main>
    <footer className="footer-band"><div className="wrap footer">
      <p>© {new Date().getFullYear()} Bhavya Chauhan</p>
      <span>New Delhi, India</span>
      <a href="#home">Back to top <ArrowUpRight size={14} /></a>
    </div></footer>
  </>;
}
