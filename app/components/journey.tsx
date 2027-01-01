'use client';
import Image from 'next/image';
import { useState } from 'react';
import type { Photo } from '../content/photos';
import { Lightbox } from './lightbox';

/** Photographs newest first, grouped by year, with category filters. */
export function Journey({ photos }: { photos: Photo[] }) {
  const [category, setCategory] = useState('All');
  const [viewing, setViewing] = useState<number | null>(null);
  const categories = ['All', ...new Set(photos.map(photo => photo.category))];
  const shown = photos.filter(photo => category === 'All' || photo.category === category);

  return <>
    {categories.length > 2 && <div className="filters" role="group" aria-label="Filter photographs">{categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setViewing(null); }}>{item}</button>)}</div>}
    {[...new Set(shown.map(photo => photo.date.slice(0, 4)))].map(year => <section key={year} className="journey-year" aria-label={year}>
    <h3>{year}</h3>
    <ul className="frames">{shown.map((photo, index) => photo.date.startsWith(year) && <li key={photo.id} data-featured={photo.featured || undefined}>
      <button type="button" aria-haspopup="dialog" onClick={() => setViewing(index)}>
        <Image src={photo.thumb} width={photo.width} height={photo.height} alt={photo.alt} sizes={photo.featured ? '(max-width: 700px) 94vw, 720px' : '(max-width: 700px) 46vw, 360px'} />
        <span><small>{photo.date.slice(0, 4)} · {photo.category}</small>{photo.title}</span>
      </button>
    </li>)}</ul>
    </section>)}
    <Lightbox label="Photographs" index={viewing} onChange={setViewing} slides={shown.map(photo => ({
      src: photo.src, width: photo.width, height: photo.height, alt: photo.alt, title: photo.title,
      caption: [photo.caption, photo.event, photo.location, photo.date].filter(Boolean).join(' · '),
      links: [...(photo.related ? [photo.related] : []), ...(photo.source ? [{ label: 'Source', href: photo.source }] : [])],
    }))} />
  </>;
}
