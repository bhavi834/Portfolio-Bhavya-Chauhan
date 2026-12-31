'use client';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { experience, projects, research, socials } from '../data';

const strengths = [
  { area: 'Full stack', tools: 'React, Next.js, Node.js, Flask, FastAPI, Laravel' },
  { area: 'AI and ML', tools: 'YOLOv8, OpenCV, PyTorch, Scikit-learn, NLP, LLMs, RAG' },
  { area: 'Languages', tools: 'Python, TypeScript, JavaScript, Java, C, C++, SQL' },
  { area: 'Data and enterprise', tools: 'MongoDB, MySQL, SAP ABAP' },
];

/** The one-minute version for recruiters. Opens from the header, the palette or a link ending in ?view=quick. */
export function QuickProfile() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => { setOpen(true); if (!dialog.current?.open) dialog.current?.showModal(); };
    if (new URLSearchParams(location.search).get('view') === 'quick') show();
    window.addEventListener('portfolio:quick', show);
    return () => window.removeEventListener('portfolio:quick', show);
  }, []);

  const close = () => dialog.current?.close();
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
      <h3>Core strengths</h3>
      <dl>{strengths.map(item => <div key={item.area}><dt>{item.area}</dt><dd>{item.tools}</dd></div>)}</dl>
      <h3>Experience</h3>
      <ul>{experience.map(job => <li key={job.company}><strong>{job.role}, {job.company}</strong><span>{job.dates}</span></li>)}</ul>
      <h3>Featured projects</h3>
      <ul>{projects.map(project => <li key={project.id}><a href={`/projects/${project.id}`}><strong>{project.name}</strong></a><span>{project.summary}</span></li>)}</ul>
      <h3>Research</h3>
      <ul>{research.map(item => <li key={item.id}><a href={`/#${item.id}`} onClick={close}><strong>{item.status}</strong></a><span>{item.title}</span></li>)}</ul>
    </div>}
  </dialog>;
}
