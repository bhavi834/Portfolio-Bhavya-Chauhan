'use client';
import Image from 'next/image';
import { Award, Download, Eye, Expand, Maximize2, Minus, Plus, SquareArrowOutUpRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { DocumentPages } from '../data';

type Props = { title: string; document: DocumentPages; variant: 'thumb' | 'button' | 'certificate'; openOn?: string };
const zooms = [100, 130, 170, 220];

/** Every page of a document in a dialog, with zoom and the original PDF. Page images load only once asked for. */
export function DocumentPreview({ title, document: doc, variant, openOn }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(0);
  const total = doc.pages.length;
  const count = total === 1 ? '1 page' : `${total} pages`;
  const show = () => { setOpen(true); setZoom(0); if (!dialog.current?.open) dialog.current?.showModal(); };

  useEffect(() => {
    if (!openOn) return;
    window.addEventListener(openOn, show);
    return () => window.removeEventListener(openOn, show);
  });

  return <>
    {variant === 'certificate'
      ? <button type="button" className="text-link cert-button" aria-haspopup="dialog" aria-label={`View certificate: ${title}`} onClick={show}>View certificate <Award size={14} aria-hidden="true" /></button>
      : variant === 'thumb'
      ? <button type="button" className="doc-thumb" aria-haspopup="dialog" aria-label={`Preview, ${count}: ${doc.name}`} onClick={show}>
        <Image src={doc.pages[0].src} width={doc.pages[0].width} height={doc.pages[0].height} alt="" sizes="(max-width: 640px) 88px, 240px" />
        <span className="doc-thumb-label"><Maximize2 size={13} aria-hidden="true" /> Preview, {count}</span>
      </button>
      : <button type="button" className="button secondary" aria-haspopup="dialog" onClick={show}>Preview resume <Eye size={16} aria-hidden="true" /></button>}
    <dialog ref={dialog} className="lightbox doc-dialog" aria-label={`${doc.name}: ${title}`} onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      onKeyDown={event => { if (event.key === '+' || event.key === '=') setZoom(Math.min(zoom + 1, zooms.length - 1)); if (event.key === '-') setZoom(Math.max(zoom - 1, 0)); if (event.key === '0') setZoom(0); }}>
      <div className="doc-bar">
        {variant === 'certificate' && <p className="doc-title">{title}</p>}
        <button type="button" className="icon-button" aria-label="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)}><Minus size={16} /></button>
        <span role="status">{zooms[zoom]}%</span>
        <button type="button" className="icon-button" aria-label="Zoom in" disabled={zoom === zooms.length - 1} onClick={() => setZoom(zoom + 1)}><Plus size={16} /></button>
        <button type="button" className="icon-button" aria-label="Toggle full screen" onClick={() => { const node = dialog.current; if (window.document.fullscreenElement) window.document.exitFullscreen(); else node?.requestFullscreen?.().catch(() => {}); }}><Expand size={16} /></button>
        {doc.file && <>
          <a className="icon-button" href={doc.file} download aria-label={`Download ${doc.name} PDF`}><Download size={16} /></a>
          <a className="icon-button" href={doc.file} target="_blank" rel="noopener noreferrer" aria-label={`Open ${doc.name} PDF in a new tab`}><SquareArrowOutUpRight size={15} /></a>
        </>}
        <button type="button" className="icon-button lightbox-close" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={18} /></button>
      </div>
      {open && <div className="doc-pages" tabIndex={0} role="region" aria-label="Document pages">
        {doc.pages.map((page, index) => <Image key={page.src} loading="eager" style={{ width: `${zooms[zoom]}%` }} src={page.src} width={page.width} height={page.height} alt={`Page ${index + 1} of ${total}: ${title}`} sizes={zoom ? '1600px' : '(max-width: 940px) 94vw, 900px'} />)}
      </div>}
    </dialog>
  </>;
}
