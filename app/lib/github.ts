/** Public data from github.com, fetched on the server without a token and cached for a day. */
const USER = 'bhavi834';
// Repositories to show, chosen by hand so course forks and work code are never listed by accident.
const FEATURED = ['Lostory--A-Smart-Community-Powered-Lost-Found-Platform', 'Stock-Market-Prediction-Platform', 'A2Z-DSA-', 'Competitive-Programming'];
const DAY = 86_400;

export type ContributionDay = { date: string; level: number; count: number };
export type Repository = { name: string; url: string; language: string | null; updated: string };

async function load(url: string) {
  const response = await fetch(url, { next: { revalidate: DAY }, signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'portfolio-site' } });
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
  return response;
}

export async function contributions(): Promise<ContributionDay[]> {
  try {
    const html = await (await load(`https://github.com/users/${USER}/contributions`)).text();
    const counts = new Map([...html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?/g)].map(match => [match[1], Number(match[2].replace(/,/g, '')) || 0]));
    return [...html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*id="([^"]+)"[^>]*data-level="(\d)"/g)]
      .map(match => ({ date: match[1], level: Number(match[3]), count: counts.get(match[2]) ?? 0 }))
      .sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    return [];
  }
}

export async function repositories(): Promise<Repository[]> {
  try {
    const list: { name: string; html_url: string; language: string | null; pushed_at: string }[] = await (await load(`https://api.github.com/users/${USER}/repos?per_page=100`)).json();
    return FEATURED.flatMap(name => list.filter(repo => repo.name === name).map(repo => ({ name: repo.name, url: repo.html_url, language: repo.language, updated: repo.pushed_at })));
  } catch {
    return [];
  }
}
