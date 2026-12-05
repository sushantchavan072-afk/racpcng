'use client';
import { useState } from 'react';
import { club, FORM_ENDPOINT } from '../data/club';
import { ArrowUpRight } from './icons';
import { PillSelect } from './ui';
import { HONEYPOT, isSpam } from '../lib/forms';

/**
 * One form for every page. fields: [{ name, label, type?, required?, options?, rows?, pattern?, title?, autoComplete? }]
 * Every entry is kept for the Admin Portal: the Join page's in Join requests (saveTo="/api/join"), every other
 * form's in the Inbox (/api/messages). It is also posted to FORM_ENDPOINT when that is set; if nothing could
 * be saved, the visitor's email app opens addressed to the club instead, so no message is ever lost.
 */
export default function Form({ title, intro, subject, fields, submitLabel = 'Send', saveTo }) {
  const [status, setStatus] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (isSpam(data)) { form.reset(); setStatus('Thank you! We will be in touch soon.'); return; } // a bot: look normal, send nothing
    delete data[HONEYPOT];
    // Kept for the Admin Portal. If that works and no form service is set, it counts as sent.
    setStatus('Sending…');
    const body = saveTo ? data : { form: subject, fields: fields.map((f) => [f.label, data[f.name] ?? '']) };
    let saved = false;
    try { saved = (await fetch(saveTo || '/api/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).ok; } catch { /* sent the usual way below */ }
    if (saved && !FORM_ENDPOINT) { form.reset(); setStatus('Thank you! We will be in touch soon.'); return; }
    if (!FORM_ENDPOINT) {
      const text = fields.map((f) => `${f.label}: ${data[f.name] ?? ''}`).join('\n');
      location.href = `mailto:${club.email}?subject=${encodeURIComponent(`${subject}: ${club.name}`)}&body=${encodeURIComponent(text)}`;
      return;
    }
    try {
      // Google Apps Script only accepts "simple" requests from a browser, so for it the JSON goes as plain text.
      const toSheets = /script\.google(usercontent)?\.com/.test(FORM_ENDPOINT);
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: toSheets ? { 'Content-Type': 'text/plain;charset=utf-8' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ _form: subject, _subject: `${subject}: ${club.name}`, ...data }),
      });
      if (!res.ok) throw new Error(res.statusText);
      if (toSheets && !(await res.json().catch(() => null))?.ok) throw new Error('not saved');
      form.reset();
      setStatus('Thank you! We will be in touch soon.');
    } catch {
      setStatus(`That did not go through. Please email ${club.email}.`);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      {title && <h2 className="form__title">{title}</h2>}
      {intro && <p className="form__intro">{intro}</p>}
      <div className="hp" aria-hidden="true">
        <label>Company website<input name={HONEYPOT} tabIndex={-1} autoComplete="off" /></label>
      </div>
      {fields.map(({ name, label, options, rows, ...rest }) => (
        <label key={name}>
          <span>{label}{rest.required && <span aria-hidden="true"> *</span>}</span>
          {options ? (
            <PillSelect name={name} options={options} defaultValue="" placeholder="Choose one" required={rest.required} ariaLabel={label} />
          ) : rows ? (
            <textarea name={name} rows={rows} {...rest} />
          ) : (
            <input name={name} type="text" {...rest} />
          )}
        </label>
      ))}
      <button className="btn" type="submit">{submitLabel} <ArrowUpRight /></button>
      <p role="status" aria-live="polite">{status}</p>
    </form>
  );
}
