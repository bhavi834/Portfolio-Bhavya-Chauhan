'use client';
import { FlaskConical } from 'lucide-react';
import { jumpTo } from './jump';
import { request } from './requests';

export function DemoButton({ id, name }: { id: string; name: string }) {
  return <button type="button" className="button secondary small" aria-label={`Try the demo: ${name}`} onClick={() => { jumpTo('lab'); request('demo', id); }}>Try the demo <FlaskConical size={14} aria-hidden="true" /></button>;
}
