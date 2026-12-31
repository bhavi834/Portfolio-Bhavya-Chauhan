/**
 * Command palette requests for a section, such as "show this demo".
 * Sections hydrate one at a time, so a request is kept until its component is ready to take it.
 */
type Kind = 'demo' | 'skill';
const pending: Partial<Record<Kind, string>> = {};

export function request(kind: Kind, value: string) {
  pending[kind] = value;
  window.dispatchEvent(new CustomEvent(`portfolio:${kind}`, { detail: value }));
}

/** Calls `take` for a request made earlier and for every later one. Returns the unsubscribe function. */
export function onRequest(kind: Kind, take: (value: string) => void) {
  const handle = (value: string) => { delete pending[kind]; take(value); };
  if (pending[kind]) handle(pending[kind]);
  const listen = (event: Event) => handle((event as CustomEvent<string>).detail);
  window.addEventListener(`portfolio:${kind}`, listen);
  return () => window.removeEventListener(`portfolio:${kind}`, listen);
}
