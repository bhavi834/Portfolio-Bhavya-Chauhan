'use client';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { achievements, education, experience, hackathons, leadership, moreLinks, navLinks, projects, research, skillGroups, socials } from '../data';
import { jumpTo } from './jump';
import { setTheme, toggleTheme } from './theme';

type Line = { text: string; typed?: boolean };
const sections = [...navLinks, ...moreLinks].map(link => link.id);
const help = [
  'about                 who this is',
  'experience            internships',
  'projects              list the projects',
  'open <project>        open a case study',
  'demo <project>        run a demonstration',
  'skills [word]         list or search skills',
  'achievements          hackathon placings and awards',
  'education             where I studied',
  'leadership            current roles',
  'github                profile link',
  'research              patent application and paper',
  'cat <project>         summary, result and stack',
  'lens <name>           engineer, researcher or builder',
  'history               what you have typed',
  'goto <section>        jump to a section',
  'theme [light|dark|system]',
  'resume                download the resume',
  'contact               email and profiles',
  'clear, exit           Tab completes, arrows recall',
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
      case 'cat': return project ? [project.summary, ...project.result, ...project.links.map(link => `${link.label}: ${link.href}`), `Stack: ${project.stack.map(skill => skill.name).join(', ')}`] : [choose];
      case 'history': return history.current.slice(0, -1).map((item, index) => `${String(index + 1).padStart(3)}  ${item}`);
      case 'lens': { const radio = document.getElementById(`lens-${arg}`); if (!radio) return ['Use lens engineer, lens researcher or lens builder, on the front page.']; go('home'); radio.click(); return []; }
      case 'open': if (!project) return [choose]; window.location.assign(`/projects/${project.id}`); return [`Opening ${project.name}.`];
      case 'demo': if (!project) return [choose]; window.location.assign(`/projects/${project.id}#demo`); return [`Opening the ${project.name} demonstration.`];
      case 'skills': {
        const found = skillGroups.map(group => ({ title: group.title, names: group.skills.map(skill => skill.name).filter(skill => skill.toLowerCase().includes(arg)) })).filter(group => group.names.length);
        return found.length ? found.map(group => `${group.title}: ${group.names.join(', ')}`) : [`No skill matches "${arg}".`];
      }
      case 'awards': case 'achievements': return [...hackathons.map(item => `${item.place.padEnd(5)}${item.title}`), ...achievements.map(item => `${item.key.padEnd(8)}${item.title}`)];
      case 'education': return education.map(item => `${item.years}: ${item.course}, ${item.school}. ${item.score}`);
      case 'leadership': return leadership.map(item => `${item.role}, ${item.place}`);
      case 'github': return [socials.github];
      case 'experience': return experience.map(job => `${job.dates}: ${job.role}, ${job.company}`);
      case 'research': return research.map(item => `${item.status}: ${item.title}`);
      case 'goto': if (!sections.includes(arg)) return [`Sections: ${sections.join(', ')}.`]; go(arg); return [];
      case 'theme': if (!arg) { toggleTheme(); return ['Theme switched.']; } if (arg !== 'light' && arg !== 'dark' && arg !== 'system') return ['Use theme light, theme dark or theme system.']; setTheme(arg); return [`Theme set to ${arg}.`];
      case 'resume': { const link = document.createElement('a'); link.href = '/Bhavya-Chauhan-Resume.pdf'; link.download = ''; link.click(); return ['Downloading the resume.']; }
      case 'contact': return [socials.email, socials.linkedin, socials.github];
      case 'exit': close(); return [];
      default: return [`Unknown command "${name}". Type help.`];
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    execute(value.trim());
  }

  function execute(command: string) {
    if (!command) return;
    history.current.push(command);
    at.current = history.current.length;
    setValue('');
    if (command.toLowerCase() === 'clear') { setLines([]); return; }
    const output = run(command).map(text => ({ text }));
    setLines(current => [...current, { text: command, typed: true }, ...output]);
  }

  // Tab completes a command, then its argument.
  function complete() {
    const words = value.toLowerCase().split(' ');
    const pool = words.length === 1 ? help.map(line => line.split(/[ ,]/)[0]) : words[0] === 'goto' ? sections : words[0] === 'theme' ? ['light', 'dark', 'system'] : words[0] === 'lens' ? ['engineer', 'researcher', 'builder'] : projects.map(item => item.id);
    const found = pool.filter(item => item.startsWith(words[words.length - 1]));
    if (found.length === 1) setValue([...words.slice(0, -1), found[0]].join(' ') + ' ');
    else if (found.length > 1) setLines(current => [...current, { text: found.join('  ') }]);
  }

  function recall(event: React.KeyboardEvent) {
    if (event.key === 'Tab' && value && !event.shiftKey) { event.preventDefault(); complete(); return; }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    at.current = Math.max(0, Math.min(history.current.length, at.current + (event.key === 'ArrowUp' ? -1 : 1)));
    setValue(history.current[at.current] ?? '');
  }

  return <dialog ref={dialog} className="console" aria-label="Developer console" onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="console-body">
      <div className="console-bar"><p>Developer console</p><button type="button" className="icon-button" aria-label="Close console" onClick={close}><X size={16} /></button></div>
      <div className="console-log" ref={log} role="log" tabIndex={0} aria-label="Console output">{lines.map((line, index) => <p key={index} data-typed={line.typed || undefined}>{line.text}</p>)}</div>
      <div className="console-suggest" role="group" aria-label="Suggested commands">{['help', 'experience', 'projects', 'research', 'achievements', 'education', 'contact', 'theme', 'clear'].map(name => <button key={name} type="button" onClick={() => execute(name)}>{name}</button>)}</div>
      <form onSubmit={submit}><span aria-hidden="true">&gt;</span><input autoFocus value={value} onChange={event => setValue(event.target.value)} onKeyDown={recall} aria-label="Command" placeholder="help" autoCapitalize="off" autoComplete="off" spellCheck={false} /></form>
    </div>
  </dialog>;
}
