import { ArrowUpRight } from 'lucide-react';
import { moreLinks, navLinks, socials } from '../data';
import { Monogram } from './monogram';

export function Footer({ home = true }: { home?: boolean }) {
  const base = home ? '' : '/';
  return <footer className="footer-band"><div className="wrap footer">
    <p className="footer-mark"><Monogram size={28} /> Engineer. Researcher. Builder.</p>
    <nav aria-label="Footer">{[...navLinks, ...moreLinks].map(link => <a key={link.id} href={`${base}#${link.id}`}>{link.label}</a>)}<a href={`${base || '/'}?view=console`}>Console</a><a href="/privacy">Privacy</a></nav>
    <div className="footer-end">
      <p>© {new Date().getFullYear()} Bhavya Chauhan, New Delhi</p>
      <a href={`mailto:${socials.email}`}>{socials.email}</a>
      <a href={home ? '#home' : '/'}>{home ? 'Back to top' : 'Home'} <ArrowUpRight size={14} aria-hidden="true" /></a>
    </div>
  </div></footer>;
}
