'use client';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    try { await navigator.clipboard.writeText(value); setStatus('copied'); }
    catch { setStatus('failed'); }
    window.setTimeout(() => setStatus('idle'), 2500);
  }
  return <>
    <button type="button" className="icon-button" aria-label={label} onClick={copy}>{status === 'copied' ? <Check size={16} /> : <Copy size={16} />}</button>
    <span className="copy-status" role="status">{status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed. Select the text instead.' : ''}</span>
  </>;
}
