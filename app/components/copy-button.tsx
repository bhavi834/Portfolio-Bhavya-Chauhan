'use client';
import { Check, Copy, Link2 } from 'lucide-react';
import { useState } from 'react';

/** With `text` it is a labelled button. A value starting with "/" is copied as a full link to this site. */
export function CopyButton({ value, label, text }: { value: string; label: string; text?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    try { await navigator.clipboard.writeText(value.startsWith('/') ? new URL(value, window.location.origin).href : value); setStatus('copied'); }
    catch { setStatus('failed'); }
    window.setTimeout(() => setStatus('idle'), 2500);
  }
  const Icon = status === 'copied' ? Check : value.startsWith('/') ? Link2 : Copy;
  return <>
    <button type="button" className={text ? 'button secondary small' : 'icon-button'} aria-label={label} onClick={copy}><Icon size={text ? 14 : 16} />{text}</button>
    <span className="copy-status" role="status">{status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed. Select the text instead.' : ''}</span>
  </>;
}
