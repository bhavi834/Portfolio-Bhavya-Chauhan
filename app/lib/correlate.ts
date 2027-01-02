/**
 * A small TF-IDF and DBSCAN for the Engineering Lab, working on synthetic alerts.
 * Written for this site. It is not the AlertLens production code.
 */
export type Alert = { at: number; service: string; check: string; severity: 1 | 2 | 3; text: string };
export type Signal = Alert & { repeats: number };
export type Vector = Map<string, number>;

/** Collapses the same check firing on the same service within the window. */
export function dedupe(alerts: Alert[], minutes: number): Signal[] {
  const kept: Signal[] = [];
  for (const alert of [...alerts].sort((a, b) => a.at - b.at)) {
    const first = kept.find(item => item.service === alert.service && item.check === alert.check && alert.at - item.at <= minutes);
    if (first) first.repeats += 1; else kept.push({ ...alert, repeats: 1 });
  }
  return kept;
}

/** Term frequency times inverse document frequency, each vector scaled to length one. */
export function tfidf(texts: string[]): Vector[] {
  const documents = texts.map(text => text.toLowerCase().match(/[a-z0-9]+/g) ?? []);
  const seen = new Map<string, number>();
  for (const words of documents) for (const word of new Set(words)) seen.set(word, (seen.get(word) ?? 0) + 1);
  return documents.map(words => {
    const vector: Vector = new Map();
    for (const word of words) vector.set(word, (vector.get(word) ?? 0) + 1);
    // Smoothed, so a word found everywhere still counts for a little.
    for (const [word, count] of vector) vector.set(word, count * (Math.log((1 + documents.length) / (1 + seen.get(word)!)) + 1));
    const length = Math.hypot(...vector.values()) || 1;
    for (const [word, weight] of vector) vector.set(word, weight / length);
    return vector;
  });
}

/** Cosine similarity of two unit vectors. */
export function cosine(a: Vector, b: Vector) {
  let sum = 0;
  for (const [word, weight] of a) sum += weight * (b.get(word) ?? 0);
  return Math.min(sum, 1);
}

/** Wording difference, plus a penalty for every ten minutes between the two alerts. */
export const distance = (a: Vector, b: Vector, minutesApart: number, penalty: number) => 1 - cosine(a, b) + Math.abs(minutesApart) / 10 * penalty;

/**
 * DBSCAN. A point with at least `minPoints` neighbours within `eps` (itself included) is a core point and
 * grows a cluster. Returns a cluster number for each point, or -1 for noise.
 */
export function dbscan(count: number, between: (i: number, j: number) => number, eps: number, minPoints: number) {
  const neighbours = Array.from({ length: count }, (_, i) => Array.from({ length: count }, (_, j) => j).filter(j => i === j || between(i, j) <= eps));
  const core = neighbours.map(near => near.length >= minPoints);
  const labels = new Array<number>(count).fill(-1);
  let cluster = 0;
  for (let start = 0; start < count; start += 1) {
    if (labels[start] !== -1 || !core[start]) continue;
    const queue = [start];
    labels[start] = cluster;
    while (queue.length) {
      const point = queue.shift()!;
      if (!core[point]) continue;
      for (const next of neighbours[point]) if (labels[next] === -1) { labels[next] = cluster; queue.push(next); }
    }
    cluster += 1;
  }
  return { labels, core };
}

export type Settings = { repeat: number; penalty: number; eps: number; minPoints: number };

export function correlate(alerts: Alert[], settings: Settings) {
  const signals = dedupe(alerts, settings.repeat);
  const vectors = tfidf(signals.map(signal => signal.text));
  const between = (i: number, j: number) => distance(vectors[i], vectors[j], signals[i].at - signals[j].at, settings.penalty);
  const { labels, core } = dbscan(signals.length, between, settings.eps, settings.minPoints);
  // Noise points are still worth reading, so each stands as an incident of its own.
  const groups = new Map<string, number[]>();
  labels.forEach((label, index) => {
    const key = label === -1 ? `single-${index}` : `cluster-${label}`;
    groups.set(key, [...(groups.get(key) ?? []), index]);
  });
  const incidents = [...groups.values()].map(members => {
    const items = members.map(index => signals[index]);
    const fired = items.reduce((sum, item) => sum + item.repeats, 0);
    const severity = Math.max(...items.map(item => item.severity));
    const weights = new Map<string, number>();
    for (const index of members) for (const [word, weight] of vectors[index]) weights.set(word, (weights.get(word) ?? 0) + weight);
    return {
      members, fired, severity,
      services: [...new Set(items.map(item => item.service))],
      from: Math.min(...items.map(item => item.at)),
      to: Math.max(...items.map(item => item.at)),
      terms: [...weights].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([word]) => word),
      // Illustrative ordering only: worst severity first, then how often it fired.
      score: severity * 10 + fired,
    };
  }).sort((a, b) => b.score - a.score || a.from - b.from);
  return { signals, vectors, between, labels, core, incidents };
}

const faults = [
  { service: 'database', check: 'connections', severity: 3, text: 'database connections exhausted', echo: [['payments', 'latency', 2, 'payments database latency high'], ['checkout', 'errors', 3, 'checkout errors calling payments database']] },
  { service: 'api', check: 'errors', severity: 3, text: 'api error rate high after release', echo: [['web', 'errors', 2, 'web error rate high calling api'], ['mobile', 'errors', 2, 'mobile error rate high calling api']] },
  { service: 'cache', check: 'memory', severity: 2, text: 'cache node memory usage high', echo: [['search', 'latency', 2, 'search latency high waiting on cache'], ['cache', 'evictions', 1, 'cache node evicting keys']] },
  { service: 'queue', check: 'depth', severity: 2, text: 'billing queue depth growing', echo: [['billing', 'delay', 2, 'billing jobs delayed in queue'], ['mail', 'delay', 1, 'mail jobs delayed in queue']] },
  { service: 'network', check: 'loss', severity: 3, text: 'network packet loss in zone east', echo: [['gateway', 'timeouts', 2, 'gateway timeouts in zone east'], ['auth', 'timeouts', 2, 'auth timeouts in zone east']] },
] as const;

/** A repeatable batch of invented alerts: two or three faults with their knock-on alerts. */
export function generate(seed: number): Alert[] {
  let state = seed >>> 0 || 1;
  const random = (n: number) => { state = (state * 48271) % 2147483647; return state % n; };
  const pool = [...faults];
  const alerts: Alert[] = [];
  let start = 0;
  for (let count = 2 + random(2); count > 0; count -= 1) {
    const fault = pool.splice(random(pool.length), 1)[0];
    for (let n = 0, times = 2 + random(2); n < times; n += 1) alerts.push({ at: start + n, service: fault.service, check: fault.check, severity: fault.severity, text: fault.text });
    for (const [service, check, severity, text] of fault.echo) alerts.push({ at: start + 1 + random(6), service, check, severity, text });
    start += 14 + random(12);
  }
  return alerts.sort((a, b) => a.at - b.at);
}
