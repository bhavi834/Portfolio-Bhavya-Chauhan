'use client';
import { Award, SquareArrowOutUpRight, X } from 'lucide-react';
import { useRef, useState } from 'react';

/** A publicly shared Drive document, shown in a dialog. Nothing is requested from Drive until it is opened. */
export function CertificatePreview({ title, href }: { title: string; href: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return <>
    <button type="button" className="text-link cert-button" aria-haspopup="dialog" aria-label={`View certificate: ${title}`} onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
      View certificate <Award size={14} aria-hidden="true" />
    </button>
    <dialog ref={dialog} className="lightbox doc-dialog cert-dialog" aria-label={`Certificate: ${title}`} onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className="doc-bar">
        <p>{title}</p>
        <a className="icon-button" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open certificate in Google Drive: ${title}`}><SquareArrowOutUpRight size={15} /></a>
        <button type="button" className="icon-button lightbox-close" aria-label="Close certificate" onClick={() => dialog.current?.close()}><X size={18} /></button>
      </div>
      {open && <iframe src={href.replace(/\/view.*$/, '/preview')} title={`Certificate: ${title}`} />}
      <p className="cert-note">Shown by Google Drive. If it stays blank, use the open button above.</p>
    </dialog>
  </>;
}
