'use client';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navLinks } from '../data';

function toggleTheme() {
  const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch { /* Storage can be blocked; the toggle still works. */ }
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-25% 0px -65% 0px' });
    ['home', ...navLinks.map(link => link.id)].forEach(id => {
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
    const desktop = window.matchMedia('(min-width: 961px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener('keydown', close);
    desktop.addEventListener('change', closeOnDesktop);
    return () => { window.removeEventListener('keydown', close); desktop.removeEventListener('change', closeOnDesktop); };
  }, [open]);

  const links = navLinks.map(link => (
    <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'location' : undefined} onClick={() => setOpen(false)}>{link.label}</a>
  ));

  return <header className="site-header">
    <nav className="wrap nav" aria-label="Main navigation">
      <a className="logo" href="#home" aria-label="Bhavya Chauhan, home" onClick={() => setOpen(false)}>bc<span>.</span></a>
      <div className="desktop-nav">{links}</div>
      <button type="button" className="icon-button theme-toggle" aria-label="Switch between light and dark theme" onClick={toggleTheme}>
        <Sun className="sun" size={18} /><Moon className="moon" size={18} />
      </button>
      <button type="button" id="menu-toggle" className="icon-button menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
    </nav>
    <div id="mobile-navigation" className="mobile-nav" hidden={!open}>{links}</div>
  </header>;
}
