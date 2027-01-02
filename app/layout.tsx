import type { Metadata } from 'next';
import { Instrument_Sans, Instrument_Serif } from 'next/font/google';
import { doi, research, socials } from './data';
import { siteOrigin } from './lib/site';
import './globals.css';

// Body text never swaps in late: a late swap would rewrap the first screen and move everything under it.
const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body', display: 'optional' });
const heading = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-heading' });
const title = 'Bhavya Chauhan | Software Engineer, AI/ML Engineer and Researcher';
const description = 'Bhavya Chauhan, software engineer, AI/ML engineer and researcher. Projects, a published patent application, an IEEE conference paper and internships at Grids Apps LLC and ONGC.';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description,
  authors: [{ name: 'Bhavya Chauhan' }],
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', locale: 'en_IN', url: '/', siteName: 'Bhavya Chauhan' },
  twitter: { card: 'summary_large_image', title, description },
  robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : { index: true, follow: true },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Bhavya Chauhan',
  url: siteOrigin,
  jobTitle: ['Software Engineer', 'AI/ML Engineer', 'Researcher'],
  image: new URL('/portrait/bhavya-chauhan-2026.jpg', siteOrigin).href,
  email: `mailto:${socials.email}`,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Manipal University Jaipur' },
  sameAs: [socials.github, socials.linkedin],
};

const [patentRecord, paperRecord] = research;
const works = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ScholarlyArticle',
      headline: paperRecord.title,
      author: ['Rishit Agnihotri', 'Bhavya Chauhan', 'Amit Chaurasia'].map(name => ({ '@type': 'Person', name })),
      identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: doi },
      sameAs: `https://doi.org/${doi}`,
      isPartOf: { '@type': 'PublicationEvent', name: '2026 IEEE Guwahati Subsection Conference (GCON)' },
    },
    {
      '@type': 'CreativeWork',
      name: patentRecord.title,
      creativeWorkStatus: 'Published patent application',
      author: ['Bhavya Chauhan', 'Dr Vaishali'].map(name => ({ '@type': 'Person', name })),
      identifier: { '@type': 'PropertyValue', propertyID: 'Indian patent application number', value: '202611046513 A' },
      datePublished: '2026-05-22',
    },
  ],
};

// Runs before first paint: the saved theme, or else the system one, with no flash.
const themeScript = "try{var t=null;try{t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch(e){}";
// Off-screen sections skip layout during the first load only. The first interaction lays out the whole
// page before any jump is calculated, so navigation links land exactly.
// Arriving on an anchor, the smooth scroll can be cut short while the page settles (seen in WebKit),
// so it is finished once after load unless the visitor has already taken over.
const arriveScript = "if(location.hash)(function(){var u=0;['wheel','touchstart','pointerdown','keydown'].forEach(function(n){addEventListener(n,function(){u=1},{once:true,capture:true,passive:true})});addEventListener('load',function(){setTimeout(function(){var t=!u&&document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView({behavior:'instant'})},300)})})()";
const layoutScript = "(function(){var d=document.documentElement,e=['pointerdown','keydown','wheel','touchstart'],f=function(){d.dataset.full='';e.forEach(function(n){removeEventListener(n,f,true)})};if(location.hash)f();else e.forEach(function(n){addEventListener(n,f,{capture:true,passive:true})})})()";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="dark" className={`${body.variable} ${heading.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript + ';' + layoutScript + ';' + arriveScript }} /></head>
    <body>
      {children}
      {[person, works].map((data, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />)}
    </body>
  </html>;
}
