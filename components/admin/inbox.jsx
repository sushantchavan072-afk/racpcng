'use client';

import { useEffect, useState } from 'react';
import { FaDownload, FaEnvelope, FaPhone, FaWhatsapp } from 'react-icons/fa6';
import { PillSelect } from '../ui';
import { Badge, Empty, SectionHead, api, saveCsv, todayIso } from './shared';
import { whatsapp } from './members';

/**
 * The Inbox: everything sent from the website's forms other than Join (those are in Members → Join requests).
 * Loads on its own; marking done and deleting are saved straight away. "Download CSV" saves what is shown.
 */
const SHOW = [['open', 'Not done'], ['done', 'Done'], ['all', 'All']];
const when = (iso) => new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
const value = (m, re) => m.fields.find(([l, v]) => re.test(l) && v)?.[1] ?? '';

export default function InboxTab({ notify }) {
  const [state, setState] = useState({ loading: true, messages: [], ready: true, error: '' });
  const [show, setShow] = useState('open');
  const [form, setForm] = useState('All forms');
  const [busy, setBusy] = useState(null);

  useEffect(() => {
    let live = true;
    api('GET', '/api/admin/messages')
      .then((d) => live && setState({ loading: false, messages: d.messages ?? [], ready: d.ready !== false, error: '' }))
      .catch((e) => live && setState({ loading: false, messages: [], ready: true, error: e.status === 423 ? 'the key that opens it was changed (FINANCE_KEY). Put the old value back in Vercel.' : e.message }));
    return () => { live = false; };
  }, []);

  const change = async (m, patch) => {
    setBusy(m.id);
    try {
      const d = await api('POST', '/api/admin/messages', { id: m.id, ...patch });
      setState((s) => ({ ...s, messages: d.messages }));
    } catch (e) { notify(e.message); } finally { setBusy(null); }
  };

  const { messages } = state;
  const forms = ['All forms', ...new Set(messages.map((m) => m.form))];
  const shown = messages.filter((m) => (show === 'all' || (show === 'done') === (m.status === 'done')) && (form === 'All forms' || m.form === form));
  const download = () => {
    const labels = [...new Set(shown.flatMap((m) => m.fields.map(([l]) => l)))];
    saveCsv(`inbox-${form === 'All forms' ? 'all' : form.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${todayIso()}`, [
      ['Received', 'Form', 'Status', ...labels],
      ...shown.map((m) => [when(m.at), m.form, m.status === 'done' ? 'Done' : 'Not done', ...labels.map((l) => m.fields.find(([x]) => x === l)?.[1] ?? '')]),
    ]);
  };

  return (
    <div className="adm-tab">
      <SectionHead title="Inbox" desc="Messages from the website’s forms: contact, patronage, reviews, board applications and avenue sign-ups. Join applications are under Members." />
      {state.error && <p className="adm-notice">The inbox couldn’t be loaded: {state.error}</p>}
      {!state.ready && <p className="adm-notice">The inbox needs saving switched on (GITHUB_TOKEN) and a key (FINANCE_KEY, or the admin password).</p>}
      {state.ready && !state.error && (
        <>
          <div className="adm-toolbar adm-pagebar">
            <PillSelect className="is-compact" options={SHOW.map(([k, l]) => (k === 'open' ? `${l} (${messages.filter((m) => m.status !== 'done').length})` : l))} ariaLabel="Show"
              value={show === 'open' ? `Not done (${messages.filter((m) => m.status !== 'done').length})` : SHOW.find(([k]) => k === show)[1]}
              onChange={(v) => setShow(SHOW.find(([, l]) => v.startsWith(l))[0])} />
            {forms.length > 2 && <PillSelect className="is-compact" options={forms} value={form} ariaLabel="Form" onChange={setForm} />}
            <button type="button" className="adm-btn is-ghost is-small" disabled={!shown.length} onClick={download}><FaDownload size={12} aria-hidden="true" /> CSV</button>
          </div>
          {state.loading ? <p className="adm-hint">Loading…</p> : !shown.length && (
            <Empty title={show === 'open' ? 'Nothing waiting.' : 'Nothing here yet.'}>What visitors send from the website’s forms appears here. Changes are saved straight away.</Empty>
          )}
          <ul className="adm-requests">
            {shown.map((m) => {
              // Typed by a visitor: only a plain address becomes a mailto link, so no ?cc=…&body=… can ride along into the reply.
              const typed = value(m, /e-?mail/i);
              const email = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(typed) ? typed : '';
              const phone = value(m, /phone|mobile|whatsapp/i).replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
              const name = value(m, /name/i) || 'Someone';
              return (
                <li key={m.id} className="adm-card adm-request">
                  <div className="adm-request-top">
                    <div className="adm-request-who">
                      <strong>{name}</strong>
                      <span>{when(m.at)} · {m.form}</span>
                    </div>
                    <Badge tone={m.status === 'done' ? 'grey' : 'blue'}>{m.status === 'done' ? 'Done' : 'New'}</Badge>
                  </div>
                  <dl className="adm-message">
                    {m.fields.filter(([, v]) => v).map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}
                  </dl>
                  <div className="adm-request-foot">
                    <span className="adm-request-contact">
                      {/^\d{10}$/.test(phone) && <a className="adm-icon" href={`tel:+91${phone}`} aria-label={`Call ${name}`} title={`Call +91 ${phone}`}><FaPhone size={13} /></a>}
                      {/^\d{10}$/.test(phone) && <a className="adm-icon" href={whatsapp(phone, `Hi ${name.split(' ')[0]}, thank you for writing to the Rotaract Club of Pune Camp Next Gen!`)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${name}`} title="WhatsApp"><FaWhatsapp size={15} /></a>}
                      {email && <a className="adm-icon" href={`mailto:${email}?subject=${encodeURIComponent(`Re: ${m.form}`)}`} aria-label={`Email ${name}`} title={email}><FaEnvelope size={13} /></a>}
                    </span>
                    <span className="adm-request-actions">
                      <button type="button" className={m.status === 'done' ? 'adm-link' : 'adm-btn is-small'} disabled={busy === m.id} onClick={() => change(m, { status: m.status === 'done' ? 'new' : 'done' })}>{m.status === 'done' ? 'Reopen' : 'Mark done'}</button>
                      <button type="button" className="adm-link is-danger" disabled={busy === m.id} onClick={() => { if (window.confirm(`Delete this message from ${name}? (For spam or duplicates.)`)) change(m, { remove: true }); }}>Delete</button>
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
