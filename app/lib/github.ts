/** Public data from github.com, fetched on the server without a token and cached for a day. */
const USER = 'bhavi834';
// Repositories to show, chosen by hand so course forks and work code are never listed by accident.
const FEATURED = ['Lostory--A-Smart-Community-Powered-Lost-Found-Platform', 'Stock-Market-Prediction-Platform', 'A2Z-DSA-', 'Competitive-Programming'];
const DAY = 86_400;

export type ContributionDay = { date: string; level: number; count: number };
export type Repository = { name: string; url: string; language: string | null; updated: string; stars: number };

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

type ApiRepository = { name: string; html_url: string; language: string | null; pushed_at: string; fork: boolean; stargazers_count: number };
const listing = async (): Promise<ApiRepository[]> => (await load(`https://api.github.com/users/${USER}/repos?per_page=100`)).json();

/** How many public repositories, forks left out, have each language as their main one. */
export async function languages(): Promise<{ name: string; count: number }[]> {
  try {
    const counts = new Map<string, number>();
    for (const repo of await listing()) if (!repo.fork && repo.language) counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  } catch {
    return [];
  }
}

export async function repositories(): Promise<Repository[]> {
  try {
    const list = await listing();
    return FEATURED.flatMap(name => list.filter(repo => repo.name === name).map(repo => ({ name: repo.name, url: repo.html_url, language: repo.language, updated: repo.pushed_at, stars: repo.stargazers_count })));
  } catch {
    return [];
  }
}
