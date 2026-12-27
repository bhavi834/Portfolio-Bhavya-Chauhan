'use client';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import { useRef, useState } from 'react';
import type { ResearchItem } from '../data';

/** A first-page thumbnail that opens every page in a dialog. Page images load only once asked for. */
export function DocumentPreview({ title, preview }: { title: string; preview: ResearchItem['preview'] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pages = Array.from({ length: preview.pages }, (_, index) => index + 1);
  const count = preview.pages === 1 ? '1 page' : `${preview.pages} pages`;

  return <>
    <button type="button" className="doc-thumb" aria-haspopup="dialog" aria-label={`Preview ${preview.name}, ${count}`} onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      <Image src={`/research/${preview.file}-1.webp`} width={preview.width} height={preview.height} alt="" sizes="(max-width: 640px) 70vw, 240px" />
      <span className="doc-thumb-label"><Maximize2 size={13} aria-hidden="true" /> Preview, {count}</span>
    </button>
    <dialog ref={dialog} className="lightbox doc-dialog" aria-label={`${preview.name}: ${title}`} onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <button type="button" className="icon-button lightbox-close" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={18} /></button>
      {open && <div className="doc-pages" tabIndex={0} role="region" aria-label="Document pages">
        {pages.map(page => <Image key={page} src={`/research/${preview.file}-${page}.webp`} width={preview.width} height={preview.height} alt={`Page ${page} of ${preview.pages}: ${title}`} sizes="(max-width: 940px) 94vw, 900px" />)}
      </div>}
    </dialog>
  </>;
}
