'use client';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Minus, Plus, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export type Slide = { src: string; width: number; height: number; alt: string; title: string; caption: string; links?: { label: string; href: string }[] };
type Props = { label: string; slides: Slide[]; index: number | null; onChange: (index: number | null) => void };
const zooms = [1, 1.6, 2.5, 4];

/** Full-screen viewer: arrow keys and swipe to move, plus and minus or a double click to zoom. */
export function Lightbox({ label, slides, index, onChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [zoom, setZoom] = useState(0);
  const open = index !== null;
  const slide = open ? slides[index] : undefined;

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);
  useEffect(() => setZoom(0), [index]);

  const turn = (by: number) => { if (index !== null) onChange((index + by + slides.length) % slides.length); };
  const scale = (by: number) => setZoom(value => Math.min(Math.max(value + by, 0), zooms.length - 1));

  function keys(event: React.KeyboardEvent) {
    if (event.key === '+' || event.key === '=') scale(1);
    else if (event.key === '-') scale(-1);
    else if (event.key === '0') setZoom(0);
    // While zoomed, the arrow keys pan the picture instead.
    else if (zoom === 0 && event.key === 'ArrowRight') turn(1);
    else if (zoom === 0 && event.key === 'ArrowLeft') turn(-1);
  }

  return <dialog ref={dialog} className="viewer" aria-label={label} onClose={() => onChange(null)} onKeyDown={keys}>
    {slide && <div className="viewer-body">
      <div className="viewer-bar">
        <p><strong>{slide.title}</strong> <span>{index! + 1} of {slides.length}</span></p>
        <div>
          <button type="button" className="icon-button" aria-label="Zoom out" disabled={zoom === 0} onClick={() => scale(-1)}><Minus size={17} /></button>
          <button type="button" className="icon-button" aria-label="Zoom in" disabled={zoom === zooms.length - 1} onClick={() => scale(1)}><Plus size={17} /></button>
          <button type="button" className="icon-button" aria-label="Close viewer" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
      </div>
      <div className="viewer-stage" data-zoomed={zoom > 0 || undefined} tabIndex={0} role="group" aria-label={slide.alt}
        onDoubleClick={() => setZoom(zoom ? 0 : 2)}
        onTouchStart={event => { touch.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null; }}
        onTouchEnd={event => {
          if (!touch.current || zoom) return;
          const dx = event.changedTouches[0].clientX - touch.current.x, dy = event.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1);
        }}>
        <div style={{ width: `${zooms[zoom] * 100}%`, height: `${zooms[zoom] * 100}%` }}>
          <Image key={slide.src} src={slide.src} width={slide.width} height={slide.height} alt={slide.alt} sizes={zoom ? '2000px' : '100vw'} />
        </div>
      </div>
      <div className="viewer-foot">
        {slides.length > 1 && <button type="button" className="icon-button" aria-label="Previous picture" onClick={() => turn(-1)}><ChevronLeft size={20} /></button>}
        <p>{slide.caption}{slide.links?.map(link => <a key={link.href} href={link.href} onClick={() => dialog.current?.close()}>{link.label}</a>)}</p>
        {slides.length > 1 && <button type="button" className="icon-button" aria-label="Next picture" onClick={() => turn(1)}><ChevronRight size={20} /></button>}
      </div>
    </div>}
  </dialog>;
}
