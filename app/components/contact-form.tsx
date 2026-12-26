'use client';
import { useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react';

const rules = {
  name: (value: string) => value.length < 2 ? 'Please enter your name (at least 2 characters).' : '',
  email: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email address.',
  subject: (value: string) => value.length < 3 ? 'Please add a subject (at least 3 characters).' : '',
  message: (value: string) => value.length < 10 ? 'Please write at least 10 characters.' : '',
};
type Field = keyof typeof rules;
const fields = Object.keys(rules) as Field[];

export function ContactForm({ configured }: { configured: boolean }) {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const startedAt = useRef(Date.now());
  const invalid = (field: Field) => ({ 'aria-invalid': errors[field] ? true : undefined, 'aria-describedby': errors[field] ? `${field}-error` : undefined });
  const hint = (field: Field) => errors[field] && <span id={`${field}-error`} className="field-error">{errors[field]}</span>;
  function recheck(event: React.FormEvent<HTMLFormElement>) {
    const target = event.target as HTMLInputElement;
    const field = target.name as Field;
    if (errors[field]) setErrors({ ...errors, [field]: rules[field](target.value.trim()) });
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'loading') return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const found = Object.fromEntries(fields.map(field => [field, rules[field](String(values[field]).trim())])) as Record<Field, string>;
    setErrors(found);
    const first = fields.find(field => found[field]);
    if (first) {
      setState('idle'); setMessage('');
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    setState('loading'); setMessage('');
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, startedAt: startedAt.current }), signal: AbortSignal.timeout(20000) });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) throw new Error(result?.error || 'Your message could not be sent. Please email me directly.');
      setState('success'); setMessage('Your message has been accepted for delivery. Thanks for reaching out!'); form.reset(); startedAt.current = Date.now();
    } catch (error) {
      setState('error');
      setMessage(error instanceof TypeError ? 'Unable to connect. Please check your connection or email me directly.' : error instanceof Error && error.name !== 'TimeoutError' ? error.message : 'The request timed out. Please try again or email me directly.');
    }
  }
  return <form className="contact-form" onSubmit={submit} onInput={recheck} noValidate aria-label="Contact Bhavya" aria-busy={state === 'loading'} aria-describedby={!configured ? 'email-setup-note' : undefined}>
    <div className="form-row"><label htmlFor="name">Name<input id="name" name="name" autoComplete="name" placeholder="Your name" required minLength={2} maxLength={80} {...invalid('name')} />{hint('name')}</label><label htmlFor="email">Email<input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} {...invalid('email')} />{hint('email')}</label></div>
    <label htmlFor="subject">Subject<input id="subject" name="subject" placeholder="What would you like to discuss?" required minLength={3} maxLength={120} {...invalid('subject')} />{hint('subject')}</label>
    <label htmlFor="message">Message<textarea id="message" name="message" placeholder="Tell me a little about it..." required minLength={10} maxLength={5000} rows={5} {...invalid('message')} />{hint('message')}</label>
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty<input id="website" name="website" tabIndex={-1} autoComplete="off" /></label></div>
    {!configured && <p id="email-setup-note" className="setup-note">The contact form is awaiting email setup. Please use the direct email link for now.</p>}
    <div className="form-bottom"><span>{configured ? 'Your message is sent securely.' : 'You can always reach me by email.'}</span><button className="button primary" disabled={!configured || state === 'loading'} type="submit">{state === 'loading' ? <>Sending <LoaderCircle className="spinner" size={16} /></> : <>Send message <ArrowUpRight size={16} /></>}</button></div>
    <p className={`form-status ${state}`} role="status" aria-live="polite">{state === 'success' && <CheckCircle2 size={16} />}{message}</p>
  </form>;
}
