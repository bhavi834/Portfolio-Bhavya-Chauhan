export type ThemeChoice = 'light' | 'dark' | 'system';

const systemTheme = () => window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

export function setTheme(choice: ThemeChoice) {
  const paint = () => { document.documentElement.dataset.theme = choice === 'system' ? systemTheme() : choice; };
  // A short cross-fade where the browser offers one and motion is welcome.
  if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(paint);
  else paint();
  try {
    if (choice === 'system') localStorage.removeItem('theme'); else localStorage.setItem('theme', choice);
  } catch { /* Storage can be blocked; the switch still works for this visit. */ }
}

export const toggleTheme = () => setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');

/** While no choice is saved, the page follows the system setting as it changes. */
export function followSystemTheme() {
  const query = window.matchMedia('(prefers-color-scheme: light)');
  const change = () => {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch { /* Blocked storage means nothing was saved. */ }
    if (!saved) document.documentElement.dataset.theme = systemTheme();
  };
  query.addEventListener('change', change);
  return () => query.removeEventListener('change', change);
}
