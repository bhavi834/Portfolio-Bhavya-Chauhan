'use client';
import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../data';
import { Lightbox } from './lightbox';

/** A large screenshot with thumbnails beneath it. The large one opens the full-screen viewer. */
export function ProjectGallery({ name, shots }: Pick<Project, 'name' | 'shots'>) {
  const [current, setCurrent] = useState(0);
  const [viewing, setViewing] = useState<number | null>(null);
  const shot = shots[current];

  return <figure className="gallery">
    <button type="button" className="shot-button" aria-haspopup="dialog" aria-label={`Enlarge ${name} ${shot.label} screenshot`} onClick={() => setViewing(current)}>
      <Image key={shot.src} src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 900px) 94vw, 720px" />
      <span className="shot-zoom" aria-hidden="true"><Maximize2 size={15} /></span>
    </button>
    <figcaption>{shot.caption}</figcaption>
    {shots.length > 1 && <div className="thumbs" role="group" aria-label={`${name} screenshots`}>
      {shots.map((item, index) => <button key={item.src} type="button" aria-pressed={index === current} onClick={() => setCurrent(index)}>{item.label}</button>)}
    </div>}
    <Lightbox label={`${name} screenshots`} index={viewing} onChange={index => { setViewing(index); if (index !== null) setCurrent(index); }}
      slides={shots.map(item => ({ ...item, title: `${name}: ${item.label}` }))} />
  </figure>;
}
