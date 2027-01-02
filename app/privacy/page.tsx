import type { Metadata } from 'next';
import { Footer } from '../components/footer';
import { Navigation } from '../components/navigation';
import { socials } from '../data';

const description = 'What this portfolio stores, what it sends and which outside services it uses.';
export const metadata: Metadata = { title: 'Privacy | Bhavya Chauhan', description, alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation home={false} />
    <main id="main" className="wrap notice prose">
      <h1>Privacy</h1>
      <p>This site has no accounts, no advertising and no analytics scripts.</p>
      <h2>Contact form</h2>
      <p>What you type is sent to the site&apos;s server, and from there to my inbox through the Resend email service. The server keeps no copy. To limit abuse it holds a scrambled form of your network address in memory for ten minutes.</p>
      <h2>Kept in your browser</h2>
      <p>Your theme choice, your keyboard shortcut preference and an unsent message draft are stored on your own device. Clearing site data removes them.</p>
      <h2>Outside services</h2>
      <p>The site is hosted by Vercel, which records ordinary request logs. GitHub activity is read by the server, so your browser does not contact GitHub for it. Links to LinkedIn, GitHub, Google Drive and publishers open those services under their own policies.</p>
      <h2>Questions</h2>
      <p>Write to <a href={`mailto:${socials.email}`}>{socials.email}</a>.</p>
    </main>
    <Footer home={false} />
  </>;
}
