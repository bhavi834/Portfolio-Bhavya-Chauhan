'use client';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { achievements, experience, hackathons, moreLinks, navLinks, projects, research, skillGroups, socials } from '../data';
import { jumpTo } from './jump';
import { request } from './requests';
import { setTheme } from './theme';

type Line = { text: string; typed?: boolean };
const sections = [...navLinks, ...moreLinks].map(link => link.id);
const help = [
  'about                 who this is',
  'projects              list the projects',
  'open <project>        open a case study',
  'demo <project>        run a demonstration',
  'skills [word]         list or search skills',
  'awards                hackathon placings and awards',
  'experience            internships',
  'research              patent application and paper',
  'goto <section>        jump to a section',
  'theme light|dark|system',
  'resume                download the resume',
  'contact               email and profiles',
  'clear, exit',
];

/** A small command line over the same facts as the page. It looks things up and moves around; it is not a chatbot. */
export default function DevConsole({ asked }: { asked: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([{ text: 'Type help to see the commands.' }]);
  const [value, setValue] = useState('');
  const history = useRef<string[]>([]);
  const at = useRef(0);

  useEffect(() => { if (!dialog.current?.open) dialog.current?.showModal(); }, [asked]);
  useEffect(() => { log.current?.scrollTo(0, log.current.scrollHeight); }, [lines]);

  const close = () => dialog.current?.close();
  const go = (id: string) => { close(); jumpTo(id); };

  function run(command: string): string[] {
    const [name, ...rest] = command.toLowerCase().split(/\s+/);
    const arg = rest.join(' ');
    const project = projects.find(item => item.id === arg);
    const choose = `Choose one of: ${projects.map(item => item.id).join(', ')}.`;
    switch (name) {
      case 'help': return help;
      case 'about': case 'whoami': return ['Bhavya Chauhan. Software Engineer, AI/ML Engineer and Researcher.', 'Computer and Communication Engineering, Manipal University Jaipur, 2023 to 2027.'];
      case 'projects': case 'ls': return projects.map(item => `${item.id.padEnd(12)}${item.kind}`);
      case 'open': if (!project) return [choose]; window.location.assign(`/projects/${project.id}`); return [`Opening ${project.name}.`];
      case 'demo': if (!project) return [choose]; go('lab'); request('demo', project.id); return [`Running the ${project.name} demonstration.`];
      case 'skills': {
        const found = skillGroups.map(group => ({ title: group.title, names: group.skills.map(skill => skill.name).filter(skill => skill.toLowerCase().includes(arg)) })).filter(group => group.names.length);
        return found.length ? found.map(group => `${group.title}: ${group.names.join(', ')}`) : [`No skill matches "${arg}".`];
      }
      case 'awards': return [...hackathons.map(item => `${item.place.padEnd(5)}${item.title}`), ...achievements.map(item => `${item.key.padEnd(8)}${item.title}`)];
      case 'experience': return experience.map(job => `${job.dates}: ${job.role}, ${job.company}`);
      case 'research': return research.map(item => `${item.status}: ${item.title}`);
      case 'goto': if (!sections.includes(arg)) return [`Sections: ${sections.join(', ')}.`]; go(arg); return [];
      case 'theme': if (arg !== 'light' && arg !== 'dark' && arg !== 'system') return ['Use theme light, theme dark or theme system.']; setTheme(arg); return [`Theme set to ${arg}.`];
      case 'resume': { const link = document.createElement('a'); link.href = '/Bhavya-Chauhan-Resume.pdf'; link.download = ''; link.click(); return ['Downloading the resume.']; }
      case 'contact': return [socials.email, socials.linkedin, socials.github];
      case 'exit': close(); return [];
      default: return [`Unknown command "${name}". Type help.`];
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const command = value.trim();
    if (!command) return;
    history.current.push(command);
    at.current = history.current.length;
    setValue('');
    if (command.toLowerCase() === 'clear') { setLines([]); return; }
    const output = run(command).map(text => ({ text }));
    setLines(current => [...current, { text: command, typed: true }, ...output]);
  }

  function recall(event: React.KeyboardEvent) {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    at.current = Math.max(0, Math.min(history.current.length, at.current + (event.key === 'ArrowUp' ? -1 : 1)));
    setValue(history.current[at.current] ?? '');
  }

  return <dialog ref={dialog} className="console" aria-label="Developer console" onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="console-body">
      <div className="console-bar"><p>Developer console</p><button type="button" className="icon-button" aria-label="Close console" onClick={close}><X size={16} /></button></div>
      <div className="console-log" ref={log} role="log" tabIndex={0} aria-label="Console output">{lines.map((line, index) => <p key={index} data-typed={line.typed || undefined}>{line.text}</p>)}</div>
      <form onSubmit={submit}><span aria-hidden="true">&gt;</span><input autoFocus value={value} onChange={event => setValue(event.target.value)} onKeyDown={recall} aria-label="Command" placeholder="help" autoCapitalize="off" autoComplete="off" spellCheck={false} /></form>
    </div>
  </dialog>;
}
