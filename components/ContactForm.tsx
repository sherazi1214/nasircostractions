'use client';
import { useState } from 'react';
import { Send, MessageCircle, Phone } from 'lucide-react';
type Co = { name: string; phone: string; phoneHref: string; whatsappNumber: string };
const whatsappLink = (n: string, t?: string) => `https://wa.me/${n}${t ? `?text=${encodeURIComponent(t)}` : ''}`;

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm({ company, serviceOptions }: { company: Co; serviceOptions: string[] }) {
  const [status, setStatus] = useState<Status>('idle');
  const [msg, setMsg] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setStatus('sending'); setMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(f.entries()))
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) { form.reset(); setStatus('sent'); return; }
      setMsg(data.error === 'rate_limited' ? 'Too many messages. Please try again in a few minutes.'
        : data.error === 'invalid' ? 'Please check your name and phone number.'
        : 'Sorry, we could not send your message.');
      setStatus('error');
    } catch {
      setMsg('Network error. Please check your connection.'); setStatus('error');
    }
  }

  const waText = `Hello ${company.name}, I'd like to discuss a project.`;

  return (
    <form className="form" onSubmit={onSubmit}>
      <h3>Request a free consultation</h3>
      {/* Honeypot: hidden from people, bots fill it */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <div className="row">
        <label>Your name<input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Full name" /></label>
        <label>Phone / WhatsApp<input name="phone" required type="tel" maxLength={30} autoComplete="tel" placeholder="03XX XXXXXXX" /></label>
      </div>
      <label>What do you need?
        <select name="service" defaultValue={serviceOptions[0]}>
          {serviceOptions.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Project details
        <textarea name="details" rows={4} maxLength={3000} placeholder="Location, size, timeline — anything that helps us respond faster." />
      </label>
      <button className="btn btn-primary btn-lg" type="submit" disabled={status === 'sending'}>
        <Send size={18} aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="form-note" role="status" aria-live="polite">
        {status === 'sent' && <strong style={{ color: '#157347' }}>Thank you! Your message has been sent. We’ll reply within one working day. </strong>}
        {status === 'error' && <strong style={{ color: '#b42318' }}>{msg} </strong>}
        {status !== 'sent' && status !== 'error' && 'We usually reply within one working day. '}
        Prefer to talk? <a href={company.phoneHref}><Phone size={13} aria-hidden="true" /> call {company.phone}</a> or{' '}
        <a href={whatsappLink(company.whatsappNumber, waText)} target="_blank" rel="noopener noreferrer"><MessageCircle size={13} aria-hidden="true" /> WhatsApp us</a>.
      </p>
    </form>
  );
}
