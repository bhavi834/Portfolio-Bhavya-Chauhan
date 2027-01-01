'use client';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { moreLinks, navLinks } from '../data';
import { CommandPalette } from './command-palette';
import { ConsoleGate } from './console-gate';
import { Monogram } from './monogram';
import { QuickProfile } from './quick-profile';
import { followSystemTheme, toggleTheme } from './theme';

/** `home` is true on the front page, where links are anchors. Other pages link back to it. */
export function Navigation({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const base = home ? '' : '/';

  useEffect(followSystemTheme, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-25% 0px -65% 0px' });
    ['home', ...navLinks.map(link => link.id), ...moreLinks.map(link => link.id)].forEach(id => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle')?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 1101px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener('keydown', close);
    desktop.addEventListener('change', closeOnDesktop);
    return () => { window.removeEventListener('keydown', close); desktop.removeEventListener('change', closeOnDesktop); };
  }, [open]);

  const link = (item: { id: string; label: string }) => <a key={item.id} href={`${base}#${item.id}`} aria-current={active === item.id ? 'location' : undefined} onClick={() => setOpen(false)}>{item.label}</a>;
  const quick = () => { setOpen(false); window.dispatchEvent(new Event('portfolio:quick')); };

  return <header className="site-header">
    <nav className="wrap nav" aria-label="Main navigation">
      <a className="logo" href={home ? '#home' : '/'} onClick={() => setOpen(false)}><Monogram /><span className="sr-only">Bhavya Chauhan, home</span></a>
      <div className="desktop-nav">{navLinks.map(link)}</div>
      <button type="button" className="quick-toggle" aria-haspopup="dialog" onClick={quick}>Quick profile</button>
      <CommandPalette />
      <button type="button" className="icon-button theme-toggle" aria-label="Switch between light and dark theme" onClick={toggleTheme}>
        <Sun className="sun" size={18} /><Moon className="moon" size={18} />
      </button>
      <button type="button" id="menu-toggle" className="icon-button menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </nav>
    <div id="mobile-navigation" className="mobile-nav" hidden={!open}>{[...navLinks, ...moreLinks].map(link)}</div>
    <QuickProfile />
    <ConsoleGate />
  </header>;
}
