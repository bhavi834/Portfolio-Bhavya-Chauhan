'use client';
import Link from 'next/link';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <main id="main" className="wrap notice" role="alert">
    <h1>Something went wrong.</h1>
    <p>This part of the site failed to load. Try again, or return to the front page.</p>
    <ul>
      <li><button type="button" className="button primary small" onClick={reset}>Try again</button></li>
      <li><Link className="button secondary small" href="/">Front page</Link></li>
    </ul>
  </main>;
}
