'use client';
import Image from 'next/image';
import { Eye, Maximize2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { DocumentPages } from '../data';

type Props = { title: string; document: DocumentPages; variant: 'thumb' | 'button'; openOn?: string };

/** Every page of a document in a dialog. Page images load only once asked for. */
export function DocumentPreview({ title, document: doc, variant, openOn }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const total = doc.pages.length;
  const count = total === 1 ? '1 page' : `${total} pages`;
  const show = () => { setOpen(true); if (!dialog.current?.open) dialog.current?.showModal(); };

  useEffect(() => {
    if (!openOn) return;
    window.addEventListener(openOn, show);
    return () => window.removeEventListener(openOn, show);
  });

  return <>
    {variant === 'thumb'
      ? <button type="button" className="doc-thumb" aria-haspopup="dialog" aria-label={`Preview ${doc.name}, ${count}`} onClick={show}>
        <Image src={doc.pages[0].src} width={doc.pages[0].width} height={doc.pages[0].height} alt="" sizes="(max-width: 640px) 88px, 240px" />
        <span className="doc-thumb-label"><Maximize2 size={13} aria-hidden="true" /> Preview, {count}</span>
      </button>
      : <button type="button" className="button secondary" aria-haspopup="dialog" onClick={show}>Preview resume <Eye size={16} aria-hidden="true" /></button>}
    <dialog ref={dialog} className="lightbox doc-dialog" aria-label={`${doc.name}: ${title}`} onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <button type="button" className="icon-button lightbox-close" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={18} /></button>
      {open && <div className="doc-pages" tabIndex={0} role="region" aria-label="Document pages">
        {doc.pages.map((page, index) => <Image key={page.src} src={page.src} width={page.width} height={page.height} alt={`Page ${index + 1} of ${total}: ${title}`} sizes="(max-width: 940px) 94vw, 900px" />)}
      </div>}
    </dialog>
  </>;
}
