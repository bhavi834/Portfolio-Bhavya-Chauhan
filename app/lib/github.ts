/** Public data from github.com, fetched on the server without a token and cached for a day. */
const USER = 'bhavi834';
const DAY = 86_400;

export type Kind = 'Personal' | 'Team' | 'Practice';
// Chosen by hand, so that forks, course copies and anything tied to an employer are never listed by accident.
// Each description is taken from the repository's own README. "Team" means it has more than one contributor.
const CURATED: { repo: string; title: string; kind: Kind; about: string }[] = [
  { repo: 'Lostory--A-Smart-Community-Powered-Lost-Found-Platform', title: 'Lostory', kind: 'Personal', about: 'Community lost-and-found platform with explainable matching and private ownership checks.' },
  { repo: 'AI-Exam-Cheat-Detector-', title: 'ExamGuard', kind: 'Personal', about: 'Browser-based exam proctoring demo that flags moments for a person to review.' },
  { repo: 'Multi-Agent-Sopra-Steria', title: 'Multi-Agent Incident System', kind: 'Team', about: 'LLM agents that triage, diagnose and resolve incidents.' },
  { repo: 'Rag-Basic-Pipeline-to-Scan-Documents-and-give-summary-', title: 'PDF RAG chatbot', kind: 'Personal', about: 'Answers questions from PDF documents with LangChain, FAISS and Gemini.' },
  { repo: 'Stock-Market-Prediction-Platform', title: 'Stock Tracker', kind: 'Personal', about: 'React application to search stocks and view market information.' },
  { repo: 'Co-Create', title: 'Co-Create', kind: 'Personal', about: 'A place for students and builders to find teammates and projects.' },
  { repo: 'Manan---Daily-Mantra-Chanting-Companion', title: 'Manan', kind: 'Personal', about: 'Mantra chanting companion with counts, streaks and audio.' },
  { repo: 'Paw-Patrol', title: 'Paw Patrol', kind: 'Personal', about: 'Pet care platform for adoption, fostering and bookings, built with PHP and MySQL.' },
  { repo: 'Podcast-Factory-in-English-and-Arabic', title: 'Podcast Factory', kind: 'Personal', about: 'Turns a text script into spoken audio.' },
  { repo: 'A2Z-DSA-', title: 'A2Z DSA', kind: 'Practice', about: 'Solutions to the Striver A2Z data structures and algorithms sheet.' },
  { repo: 'Competitive-Programming', title: 'Competitive Programming', kind: 'Practice', about: 'Code for competitive programming.' },
];

export type ContributionDay = { date: string; level: number; count: number };
export type Repository = { title: string; kind: Kind; about: string; url: string; language: string | null; updated: string; stars: number; forks: number };
export type Activity = { what: string; title: string; url: string; date: string };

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

type ApiRepository = { name: string; html_url: string; language: string | null; pushed_at: string; stargazers_count: number; forks_count: number };
const listing = async (): Promise<ApiRepository[]> => (await load(`https://api.github.com/users/${USER}/repos?per_page=100`)).json();

export async function repositories(): Promise<{ total: number | null; list: Repository[] }> {
  try {
    const all = await listing();
    return {
      total: all.length,
      list: CURATED.flatMap(({ repo, ...shown }) => all.filter(item => item.name === repo).map(item => ({ ...shown, url: item.html_url, language: item.language, updated: item.pushed_at, stars: item.stargazers_count, forks: item.forks_count }))),
    };
  } catch {
    return { total: null, list: [] };
  }
}

const verbs: Record<string, string> = { PushEvent: 'Pushed to', PullRequestEvent: 'Worked on a pull request in', CreateEvent: 'Created a branch or repository in', ReleaseEvent: 'Published a release of', IssuesEvent: 'Worked on an issue in' };
type ApiEvent = { type: string; repo: { name: string }; created_at: string };

/** Latest public activity in the listed repositories and this site, the newest line per repository. */
export async function activity(): Promise<Activity[]> {
  try {
    const events: ApiEvent[] = await (await load(`https://api.github.com/users/${USER}/events/public?per_page=60`)).json();
    const names = new Map<string, string>([...CURATED.map(item => [`${USER}/${item.repo}`, item.title] as const), [`${USER}/Portfolio-Bhavya-Chauhan`, 'This portfolio'] as const]);
    const seen = new Map<string, Activity>();
    for (const event of events) {
      const title = names.get(event.repo.name), what = verbs[event.type], date = event.created_at.slice(0, 10);
      if (title && what && !seen.has(title)) seen.set(title, { what, title, url: `https://github.com/${event.repo.name}`, date });
    }
    return [...seen.values()].slice(0, 4);
  } catch {
    return [];
  }
}
