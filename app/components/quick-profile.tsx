'use client';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CopyButton } from './copy-button';
import { achievements, education, experience, hackathons, projects, research, socials } from '../data';

const strengths = [
  { area: 'Full stack', tools: 'React, Next.js, Node.js, Flask, FastAPI, Laravel' },
  { area: 'AI and ML', tools: 'YOLOv8, OpenCV, PyTorch, Scikit-learn, NLP, LLMs, RAG' },
  { area: 'Languages', tools: 'Python, TypeScript, JavaScript, Java, C, C++, SQL' },
  { area: 'Data and enterprise', tools: 'MongoDB, MySQL, SAP ABAP' },
];

// The same facts, ordered for the role being filled.
const roles = [
  { id: 'general', label: 'Any role', areas: ['Full stack', 'AI and ML', 'Languages', 'Data and enterprise'], order: ['alertlens', 'safevision', 'restovyn'], proof: ['Hackathons: 1st at Indo-Swiss, 2nd at HPE Synergy', '2 internships: Grids Apps LLC and ONGC', 'Published patent application and IEEE conference paper'] },
  { id: 'fullstack', label: 'Full stack', areas: ['Full stack', 'Languages'], order: ['restovyn', 'alertlens', 'safevision'], proof: ['Next.js and React modules for a multi-tenant CMS at Grids Apps LLC', 'Professional contribution to RESTOVYN, a multi-tenant Laravel platform', 'AlertLens: FastAPI backend with a React dashboard'] },
  { id: 'ai', label: 'AI and ML', areas: ['AI and ML', 'Languages'], order: ['alertlens', 'safevision', 'restovyn'], proof: ['AlertLens: 91.7% incident detection accuracy, 91.4% cluster purity', 'SafeVision: YOLOv8 hard-hat detection with human review', '2nd place, HPE Synergy Hackathon with Team SpaceX'] },
  { id: 'research', label: 'Research', areas: ['AI and ML', 'Languages'], order: ['alertlens', 'safevision', 'restovyn'], proof: ['Published patent application 202611046513 A', 'IEEE GCON 2026 paper on federated learning and fluid antennas', 'Vice President, Student Research Forum'] },
  { id: 'enterprise', label: 'Enterprise', areas: ['Data and enterprise', 'Full stack'], order: ['restovyn', 'alertlens', 'safevision'], proof: ['SAP ABAP intern at ONGC: EMD Management System for Project ICE', 'Module Pool, Open SQL, ALV reports and Adobe PDF forms', 'Multi-tenant platform experience at Grids Apps LLC and on RESTOVYN'] },
];

/** The one-minute version for recruiters. Opens from the header, the palette or a link ending in ?view=quick. */
export function QuickProfile() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(roles[0]);

  useEffect(() => {
    const show = () => { setOpen(true); if (!dialog.current?.open) dialog.current?.showModal(); };
    if (new URLSearchParams(location.search).get('view') === 'quick') show();
    window.addEventListener('portfolio:quick', show);
    return () => window.removeEventListener('portfolio:quick', show);
  }, []);

  const close = () => dialog.current?.close();
  const featured = role.order.map(id => projects.find(project => project.id === id)!);
  const summary = [`Bhavya Chauhan, ${role.label === 'Any role' ? 'Software and AI/ML Engineer' : `for ${role.label} roles`}. B.Tech CCE, Manipal University Jaipur, 2027, CGPA 7.95.`, ...role.proof.map(line => `- ${line}`), `${socials.email} | ${socials.github}`].join('\n');
  return <dialog ref={dialog} className="quick" aria-labelledby="quick-title" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) close(); }}>
    {open && <div className="quick-body">
      <button type="button" className="icon-button quick-close" aria-label="Close quick profile" onClick={close}><X size={18} /></button>
      <p className="eyebrow">Quick profile</p>
      <h2 id="quick-title">Bhavya Chauhan</h2>
      <p>Software Engineer, AI/ML Engineer and Researcher. B.Tech in Computer and Communication Engineering at Manipal University Jaipur, 2023 to 2027, CGPA 7.95. New Delhi, India.</p>
      <div className="quick-actions">
        <a className="button primary" href="/Bhavya-Chauhan-Resume.pdf" download>Download resume</a>
        <a className="button secondary" href={`mailto:${socials.email}`}>Email</a>
        <a className="button secondary" href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="button secondary" href={socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <h3>Work experience</h3>
      <ul>{experience.map(job => <li key={job.company}><strong>{job.role}, {job.company}</strong><span>{job.dates}</span></li>)}</ul>
      <h3>Hiring for</h3>
      <div className="filters small" role="group" aria-label="Role you are hiring for">{roles.map(item => <button key={item.id} type="button" aria-pressed={role === item} onClick={() => setRole(item)}>{item.label}</button>)}</div>
      <ul className="quick-proof">{role.proof.map(line => <li key={line}>{line}</li>)}</ul>
      <div className="quick-actions">
        <CopyButton value={summary} label="Copy summary for this role" text="Copy summary" />
        <button type="button" className="button secondary small" onClick={() => window.print()}>Print or save as PDF</button>
      </div>
      <h3>Core strengths</h3>
      <dl>{strengths.filter(item => role.areas.includes(item.area)).map(item => <div key={item.area}><dt>{item.area}</dt><dd>{item.tools}</dd></div>)}</dl>
      <h3>Featured projects</h3>
      <ul>{featured.map(project => <li key={project.id}><a href={`/projects/${project.id}`}><strong>{project.name}</strong></a><span>{project.summary}</span></li>)}</ul>
      <h3>Achievements</h3>
      <ul>{hackathons.map(item => <li key={item.title}><strong>{item.place}, {item.title}</strong><span>{item.detail}</span></li>)}{achievements.map(item => <li key={item.title}><strong>{item.key} {item.title}</strong><span>{item.detail}</span></li>)}</ul>
      <h3>Education</h3>
      <ul><li><strong>{education[0].school}</strong><span>{education[0].course}, {education[0].years}, {education[0].score}</span></li></ul>
      <h3>Research</h3>
      <ul>{research.map(item => <li key={item.id}><a href={`/#${item.id}`} onClick={close}><strong>{item.status}</strong></a><span>{item.title}</span></li>)}</ul>
    </div>}
  </dialog>;
}
