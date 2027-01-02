import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from './components/footer';
import { Navigation } from './components/navigation';
import { projects } from './data';

export const metadata: Metadata = { title: 'Page not found | Bhavya Chauhan', robots: { index: false } };

export default function NotFound() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation home={false} />
    <main id="main" className="wrap notice">
      <p className="notice-code" aria-hidden="true">404</p>
      <h1>This page is not here.</h1>
      <p>The address may be mistyped, or the page may have moved. These exist:</p>
      <ul>
        <li><Link className="button primary small" href="/">Front page</Link></li>
        {projects.map(project => <li key={project.id}><a className="button secondary small" href={`/projects/${project.id}`}>{project.name} case study</a></li>)}
      </ul>
    </main>
    <Footer home={false} />
  </>;
}
