import type { Metadata } from 'next';
import { DM_Sans, Manrope } from 'next/font/google';
import './globals.css';

const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' });
const heading = Manrope({ subsets: ['latin'], variable: '--font-heading' });
const origin = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');
const title = 'Bhavya Chauhan | Software Developer & AI/ML Engineer';
const description = 'Bhavya Chauhan, Software Developer and AI/ML Engineer. Projects AlertLens, SafeVision and RESTOVYN, and internships at Grid Apps LLC and ONGC.';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  authors: [{ name: 'Bhavya Chauhan' }],
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', locale: 'en_IN', url: '/', siteName: 'Bhavya Chauhan' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
};

// Runs before first paint so a saved light theme does not flash dark.
const themeScript = "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="dark" className={`${body.variable} ${heading.variable}`} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body>{children}</body>
  </html>;
}
