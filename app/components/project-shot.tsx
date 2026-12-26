'use client';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import { useRef } from 'react';

type Props = { name: string; src: string; width: number; height: number; alt: string; caption: string };

/** A real screenshot that opens full size in a native dialog, which handles focus and Escape. */
export function ProjectShot({ name, src, width, height, alt, caption }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <figure className="shot">
    <button type="button" className="shot-button" aria-label={`Enlarge ${name} screenshot`} onClick={() => dialog.current?.showModal()}>
      <Image src={src} width={width} height={height} alt={alt} sizes="(max-width: 960px) 100vw, 640px" />
      <span className="shot-zoom" aria-hidden="true"><Maximize2 size={15} /></span>
    </button>
    <figcaption>{caption}</figcaption>
    <dialog ref={dialog} className="lightbox" aria-label={`${name} screenshot`} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <button type="button" className="icon-button lightbox-close" aria-label="Close screenshot" onClick={() => dialog.current?.close()}><X size={18} /></button>
      <Image src={src} width={width} height={height} alt={alt} sizes="100vw" />
    </dialog>
  </figure>;
}
