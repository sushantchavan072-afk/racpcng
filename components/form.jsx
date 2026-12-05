'use client';
import { useState } from 'react';
import { club, FORM_ENDPOINT } from '../data/club';
import { ArrowUpRight } from './icons';

/**
 * One form for every page. fields: [{ name, label, type?, required?, options?, rows?, pattern?, title?, autoComplete? }]
 * Posts to FORM_ENDPOINT when set; otherwise opens the visitor's email app addressed to the club.
 */
export default function Form({ title, intro, subject, fields, submitLabel = 'Send' }) {
  const [status, setStatus] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { form: subject, ...Object.fromEntries(new FormData(form)) };
    if (!FORM_ENDPOINT) {
      const body = fields.map((f) => `${f.label}: ${data[f.name] ?? ''}`).join('\n');
      location.href = `mailto:${club.email}?subject=${encodeURIComponent(`${subject}: ${club.name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus('Sending…');
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      setStatus('Thank you! We will be in touch soon.');
    } catch {
      setStatus(`That did not go through. Please email ${club.email}.`);
    }
  }

  return (
    <form className="form glass" onSubmit={onSubmit}>
      {title && <h2 className="form__title">{title}</h2>}
      {intro && <p className="form__intro">{intro}</p>}
      {fields.map(({ name, label, options, rows, ...rest }) => (
        <label key={name}>
          {label}{rest.required && <span aria-hidden="true"> *</span>}
          {options ? (
            <select name={name} required={rest.required} defaultValue="">
              <option value="" disabled>Choose one</option>
              {options.map((o) => <option key={o}>{o}</option>)}
            </select>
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
