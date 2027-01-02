import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Bhavya Chauhan, software engineer, AI/ML engineer and researcher';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const portrait = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), 'public/portrait/bhavya-chauhan-2026.jpg'))).toString('base64')}`;
  return new ImageResponse(<div style={{ background: '#111214', color: '#F4F0E6', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '70px 80px' }}>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ color: '#C5A35C', fontSize: 24, letterSpacing: 5 }}>ENGINEER. RESEARCHER. BUILDER.</div>
      <div style={{ fontSize: 110, letterSpacing: -4, marginTop: 30, lineHeight: 1 }}>Bhavya</div>
      <div style={{ fontSize: 110, letterSpacing: -4, lineHeight: 1.05, color: '#E8B83E' }}>Chauhan</div>
      <div style={{ fontSize: 28, color: '#b7b2a6', marginTop: 34 }}>Software Engineer | AI/ML Engineer | Researcher</div>
    </div>
    <div style={{ display: 'flex', background: '#F4F0E6', padding: 14, borderRadius: '200px 200px 14px 14px' }}>
      {/* next/og renders plain elements only. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={portrait} width={348} height={378} alt="" style={{ borderRadius: '186px 186px 6px 6px' }} />
    </div>
  </div>, size);
}
