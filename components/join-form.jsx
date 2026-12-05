'use client';
import { useState } from 'react';
import { club, FORM_ENDPOINT } from '../data/club';
import { ArrowUpRight } from './icons';

/** Posts to FORM_ENDPOINT when set; otherwise opens the visitor's email app addressed to the club. */
export default function JoinForm() {
  const [status, setStatus] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!FORM_ENDPOINT) {
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
      location.href = `mailto:${club.email}?subject=${encodeURIComponent(`Joining ${club.name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus('Sending…');
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      e.target.reset();
      setStatus('Thank you! We will be in touch soon.');
    } catch {
      setStatus(`That did not go through. Please email ${club.email}.`);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Name<input name="Name" required autoComplete="name" /></label>
      <label>Email<input name="Email" type="email" required autoComplete="email" /></label>
      <label>Phone<input name="Phone" type="tel" autoComplete="tel" /></label>
      <label>College or work<input name="College or work" /></label>
      <label>Why do you want to join?<textarea name="Why" rows={4} /></label>
      <button className="btn" type="submit">Send <ArrowUpRight /></button>
      <p role="status" aria-live="polite">{status}</p>
    </form>
  );
}
