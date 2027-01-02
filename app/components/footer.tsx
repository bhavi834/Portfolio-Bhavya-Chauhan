import { ArrowUp } from 'lucide-react';
import { Monogram } from './monogram';

export function Footer({ home = true }: { home?: boolean }) {
  return <footer className="footer-band"><div className="wrap footer">
    <p className="footer-mark"><Monogram size={28} /> Engineer. Researcher. Builder.</p>
    <p className="footer-copy">© {new Date().getFullYear()} Bhavya Chauhan, New Delhi</p>
    <nav aria-label="Footer">
      <a href={`${home ? '' : '/'}?view=console`}>Console</a>
      <a href="/privacy">Privacy</a>
      <a href={home ? '#home' : '/'}>{home ? 'Back to top' : 'Home'} <ArrowUp size={14} aria-hidden="true" /></a>
    </nav>
  </div></footer>;
}
