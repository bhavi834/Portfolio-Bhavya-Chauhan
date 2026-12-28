import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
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
import { SkillChip } from './components/tech';
import { HeroGlow } from './components/hero-glow';
import { achievements, education, experience, highlights, leadership, marqueeRows, projects, resume, skillGroups, socials, stats } from './data';

const external = { target: '_blank', rel: 'noopener noreferrer' };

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
          <ul className="highlights" aria-label="Recent results">{highlights.map(item => <li key={item.id}>
            <a href={`#${item.id}`}><strong>{item.name}</strong> {item.text} <ArrowUpRight size={13} aria-hidden="true" /></a>
          </li>)}</ul>
        </div>
        <TechMarquee rows={marqueeRows} />
      </section>

      <section id="stats" className="wrap stats" aria-label="Highlights">
        <dl>{stats.map(stat => <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd><strong>{stat.value}</strong><span>{stat.detail}</span></dd>
        </div>)}</dl>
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
        <div className="skill-groups">{skillGroups.map(group => <div key={group.title} className="skill-row">
          <h3>{group.title}</h3>
          <ul className="chips">{group.skills.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul>
        </div>)}</div>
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
          {item.detail && <p>{item.detail}</p>}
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
