/** Scrolls to a section of the front page, going there first from any other page. */
export function jumpTo(id: string) {
  if (!document.getElementById(id)) { window.location.assign(`/#${id}`); return; }
  window.dispatchEvent(new Event('portfolio:show-all'));
  document.documentElement.dataset.full = '';
  // The native method: Next.js wraps history.pushState in a router update, which would
  // discard the server HTML of any section that has not hydrated yet.
  History.prototype.pushState.call(window.history, null, '', `#${id}`);
  // Wait a frame so a filtered-out project is back before scrolling to it.
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
}
