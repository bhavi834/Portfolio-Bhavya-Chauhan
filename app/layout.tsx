import type { Metadata } from 'next';
import { DM_Sans, Kanit } from 'next/font/google';
import { socials } from './data';
import { siteOrigin } from './lib/site';
import './globals.css';

const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' });
const heading = Kanit({ subsets: ['latin'], weight: ['600', '800'], variable: '--font-heading' });
const title = 'Bhavya Chauhan | Software Developer & AI/ML Engineer';
const description = 'Bhavya Chauhan, Software Developer and AI/ML Engineer. Projects AlertLens, SafeVision and RESTOVYN, and internships at Grid Apps LLC and ONGC.';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description,
  authors: [{ name: 'Bhavya Chauhan' }],
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', locale: 'en_IN', url: '/', siteName: 'Bhavya Chauhan' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Bhavya Chauhan',
  url: siteOrigin,
  jobTitle: 'Software Developer and AI/ML Engineer',
  email: `mailto:${socials.email}`,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Manipal University Jaipur' },
  sameAs: [socials.github, socials.linkedin],
};

// Runs before first paint so a saved light theme does not flash dark.
const themeScript = "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="dark" className={`${body.variable} ${heading.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
    </body>
  </html>;
}
