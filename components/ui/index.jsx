'use client';

// Controls shared by the Admin Portal and the reimbursement page (ported from the Khopoli club site).
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaArrowRight as ArrowUpRight, FaChevronDown as ChevronDown, FaCheck as Check, FaChevronLeft as ChevronLeft, FaChevronRight as ChevronRight, FaCalendarDays as CalendarIcon } from 'react-icons/fa6';

export function Segmented({ options, value, onChange, label }) {
  const box = useRef(null);
  const thumb = useRef(null);
  useLayoutEffect(() => {
    const el = box.current;
    const t = thumb.current;
    if (!el || !t) return undefined;
    const place = () => {
      const b = el.querySelector('[aria-pressed="true"]');
      if (!b) return;
      t.style.width = `${b.offsetWidth}px`;
      t.style.height = `${b.offsetHeight}px`;
      t.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px)`; // the row can wrap on narrow screens
    };
    place();
    el.dataset.thumb = '';
    const raf = requestAnimationFrame(() => { el.dataset.ready = ''; }); // glide only after the first placement
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [value]);
  return (
    <div className="segmented" ref={box} role="group" aria-label={label}>
      <span className="segmented-thumb" ref={thumb} aria-hidden="true" />
      {options.map(([k, l]) => (
        <button key={k} type="button" aria-pressed={value === k} className={value === k ? 'is-active' : ''} onClick={() => onChange(k)}>{l}</button>
      ))}
    </div>
  );
}

/**
 * The site's dropdown: a pill button that opens a floating card of pill-shaped options, used instead of
 * the browser's own select menu. It behaves like a select: arrow keys, Home/End, Enter or Space to pick,
 * Escape to close, typing a letter jumps to an option, and a click outside closes it. In a form, a hidden
 * input carries the value, and the form's reset puts it back to the default. The open list is drawn in a
 * layer on top of the page (so cards and sections below can never cover it) and follows its button
 * when the page scrolls or resizes.
 */
export function PillSelect({ id, name, options, value: controlled, defaultValue, onChange, ariaLabel, className = '', multiple = false, placeholder = 'None', required = false }) {
  const initial = defaultValue ?? options[0];
  const [inner, setInner] = useState(initial);
  const value = controlled ?? inner;
  // multiple: `value` is an array; picking an option ticks or unticks it and the list stays open.
  const picked = (o) => (multiple ? (value ?? []).includes(o) : o === value);
  const empty = multiple ? !(value ?? []).length : !value;
  const shown = empty ? placeholder : multiple ? value.join(', ') : value;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(null); // where the open list sits on screen
  const wrap = useRef(null);
  const btn = useRef(null);
  const list = useRef(null);
  const typed = useRef({ text: '', at: 0 });
  const listId = useId();

  const place = useCallback(() => {
    const r = btn.current.getBoundingClientRect();
    const need = Math.min(340, options.length * 46 + 14);
    const below = window.innerHeight - r.bottom;
    const up = below < need + 16 && r.top > below;
    const room = (up ? r.top : below) - 24; // keep the list on screen, scrolling inside it if needed
    setPos({ left: r.left, width: r.width, up, top: up ? undefined : r.bottom + 8, bottom: up ? window.innerHeight - r.top + 8 : undefined, maxHeight: Math.max(160, Math.min(340, room)) });
  }, [options.length]);
  const show = () => {
    place();
    setActive(multiple ? 0 : Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const close = (refocus = true) => { setOpen(false); if (refocus) btn.current?.focus(); };
  const choose = (v) => {
    if (multiple) { const list = value ?? []; onChange?.(list.includes(v) ? list.filter((x) => x !== v) : options.filter((o) => o === v || list.includes(o))); return; }
    if (controlled === undefined) setInner(v);
    if (v !== value) onChange?.(v);
    close();
  };

  useEffect(() => {
    if (!open) return undefined;
    list.current?.focus({ preventScroll: true });
    const away = (e) => { if (!wrap.current?.contains(e.target) && !list.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return () => {
      document.removeEventListener('pointerdown', away);
      window.removeEventListener('scroll', place, true);
      window.removeEventListener('resize', place);
    };
  }, [open, place]);
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);
  useEffect(() => {
    const form = wrap.current?.closest('form');
    if (!form) return undefined;
    const reset = () => setInner(initial);
    form.addEventListener('reset', reset);
    return () => form.removeEventListener('reset', reset);
  }, [initial]);

  const onListKey = (e) => {
    const last = options.length - 1;
    const moves = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last };
    if (e.key in moves) { e.preventDefault(); setActive(moves[e.key]); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(options[active]); return; }
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') { setOpen(false); return; }
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const now = e.timeStamp;
      typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : '') + e.key.toLowerCase(), at: now };
      const from = typed.current.text.length > 1 ? active : active + 1;
      const order = [...options.slice(from), ...options.slice(0, from)];
      const hit = order.find((o) => o.toLowerCase().startsWith(typed.current.text));
      if (hit) setActive(options.indexOf(hit));
    }
  };

  return (
    <div ref={wrap} className={`pill-select ${open ? 'is-open' : ''} ${className}`}>
      <button
        ref={btn} id={id} type="button" className="pill-select-btn"
        aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? listId : undefined}
        aria-label={ariaLabel ? `${ariaLabel}: ${shown}` : undefined}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(); } }}
      >
        <span className={`pill-select-value${empty ? ' is-placeholder' : ''}`}>{shown}</span>
        <span className="pill-select-chev" aria-hidden="true"><ChevronDown size={12} /></span>
      </button>
      {name && (required
        // A real (invisible) input under the button, so the browser's "please choose" check works and points here.
        ? <input className="pill-select-req" tabIndex={-1} aria-hidden="true" name={name} required value={multiple ? (value ?? []).join(', ') : value} onChange={() => {}} />
        : <input type="hidden" name={name} value={multiple ? (value ?? []).join(', ') : value} />)}
      {open && pos && createPortal(
        <ul
          ref={list} id={listId} className={`pill-select-list ${pos.up ? 'is-up' : ''}${multiple ? ' is-multi' : ''}`} role="listbox" tabIndex={-1} aria-multiselectable={multiple || undefined}
          style={{ left: pos.left, width: pos.width, top: pos.top, bottom: pos.bottom, maxHeight: pos.maxHeight }}
          aria-label={ariaLabel} aria-activedescendant={`${listId}-${active}`} onKeyDown={onListKey}
        >
          {options.map((o, i) => (
            <li
              key={o} id={`${listId}-${i}`} role="option" aria-selected={picked(o)}
              className={`pill-select-option ${i === active ? 'is-active' : ''}`}
              onPointerMove={() => setActive(i)} onClick={() => choose(o)}
            >
              <span>{o}</span>
              {picked(o) && <Check size={12} aria-hidden="true" />}
            </li>
          ))}
        </ul>,
        document.body,
      )}
    </div>
  );
}

/** /reimbursement: a member asks to be paid back, with a photo of the bill (lands in the Admin Portal). */
export function ClaimForm({ events }) {
  const [state, setState] = useState({ kind: 'idle', text: '' });
  const [date, setDate] = useState('');
  const [event, setEvent] = useState('Not for an event');
  const formRef = useRef(null);
  async function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const file = data.get('receipt');
    if (!date) { setState({ kind: 'error', text: 'Please choose the date on the bill.' }); return; }
    if (!(file instanceof File) || !file.size) { setState({ kind: 'error', text: 'Please add a photo of the receipt.' }); return; }
    setState({ kind: 'sending', text: '' });
    try {
      const { preparePhoto } = await import('../admin/shared');
      const { data: receipt } = await preparePhoto(file, { max: 1600 });
      const res = await fetch('/api/claim', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.get('name'), phone: data.get('phone'), description: data.get('description'), amount: data.get('amount'), date, event: event === 'Not for an event' ? '' : event, receipt, website: data.get('website') }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || 'Sorry, that did not go through. Please try again.');
      formRef.current?.reset(); setDate(''); setEvent('Not for an event');
      setState({ kind: 'sent', text: 'Sent. The Treasurer will check it and pay you back; you’ll hear from the club once it’s done.' });
    } catch (err) { setState({ kind: 'error', text: err.message }); }
  }
  const today = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
  return (
    <form ref={formRef} className="form" onSubmit={onSubmit}>
      <h2 className="form__title">Ask to be paid back</h2>
      <p className="form__intro">For money you spent from your own pocket on club work. Use the phone number the club has for you.</p>
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Your phone<input name="phone" type="tel" required pattern="[0-9]{10}" title="Enter a 10-digit phone number" autoComplete="tel-national" /></label>
      <label>What it was for<input name="description" required minLength={3} maxLength={200} placeholder="For example: banners for Urban Roots" /></label>
      <label>Amount (₹)<input name="amount" required inputMode="decimal" pattern="[0-9]+(\.[0-9]{1,2})?" title="Numbers only, for example 450" /></label>
      <div className="form__field"><span id="c-date-l">Date on the bill</span><DatePicker id="c-date" ariaLabel="Date on the bill" value={date} max={today} onChange={setDate} /></div>
      <div className="form__field"><span>Event (optional)</span><PillSelect id="c-event" options={['Not for an event', ...events]} value={event} ariaLabel="Event" onChange={setEvent} /></div>
      <label>Photo of the receipt<input name="receipt" type="file" accept="image/*" required /><small>Stored privately; only the club’s board can see it.</small></label>
      <button type="submit" className="btn" disabled={state.kind === 'sending'}>{state.kind === 'sending' ? 'Sending…' : 'Send claim'} <ArrowUpRight aria-hidden="true" /></button>
      <p className={state.kind === 'error' ? 'is-error' : ''} role="status" aria-live="polite">{state.text}</p>
    </form>
  );
}

/* ---------------------------------------------------------------- Date picker */

const DP_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DP_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const dpIso = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const dpParts = (iso) => { const [y, m, d] = iso.split('-').map(Number); return { y, m: m - 1, d }; };
const dpValid = (iso) => typeof iso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(iso);
const dpToday = () => { const t = new Date(); return dpIso(t.getFullYear(), t.getMonth(), t.getDate()); };
const dpAdd = (iso, days) => { const { y, m, d } = dpParts(iso); const t = new Date(Date.UTC(y, m, d + days)); return dpIso(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()); };
const dpAddMonths = (iso, n) => { const { y, m, d } = dpParts(iso); const last = new Date(Date.UTC(y, m + n + 1, 0)).getUTCDate(); const t = new Date(Date.UTC(y, m + n, Math.min(d, last))); return dpIso(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()); };
const dpWeekday = (iso) => { const { y, m, d } = dpParts(iso); return (new Date(Date.UTC(y, m, d)).getUTCDay() + 6) % 7; }; // Monday = 0
/** "Fri, 27 Nov 2026" (or "27 Nov" without the year, for birthdays). */
export const formatDate = (iso, { year = true, weekday = true } = {}) => {
  if (!dpValid(iso)) return '';
  const { y, m, d } = dpParts(iso);
  return `${weekday ? `${DP_DAYS[dpWeekday(iso)].slice(0, 3)}, ` : ''}${d} ${DP_MONTHS[m].slice(0, 3)}${year ? ` ${y}` : ''}`;
};

/**
 * A date field in the site's own style: a pill that opens a calendar. Month and year can be picked from the
 * header (handy for birthdays), "Today" jumps to today, and an optional field can be cleared. Keyboard:
 * arrow keys move a day or a week, Page Up/Down a month, Home/End the week, Enter picks, Escape closes.
 * value / onChange use "YYYY-MM-DD" ('' when empty).
 */
export function DatePicker({ id, value = '', onChange, min, max, ariaLabel, placeholder = 'Choose a date', clearable = false, showYear = true, startView = 'days', startYear }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('days'); // 'days' | 'months' | 'years'
  const [cursor, setCursor] = useState(''); // the day that has keyboard focus (and sets the month shown)
  const [pos, setPos] = useState(null);
  const wrap = useRef(null);
  const btn = useRef(null);
  const pop = useRef(null);
  const gridId = useId();
  const today = dpToday();
  const allowed = (iso) => (!min || iso >= min) && (!max || iso <= max);

  const place = useCallback(() => {
    const r = btn.current.getBoundingClientRect();
    const width = Math.min(window.innerWidth - 24, 344); // a calendar-sized box, whatever the field's width
    const left = Math.min(Math.max(12, r.left), window.innerWidth - width - 12);
    setPos({ left, width, above: r.top, below: r.bottom });
  }, []);
  // Below the field when it fits, else above it, else as high as the screen allows: always fully on screen.
  useLayoutEffect(() => {
    const el = pop.current;
    if (!open || !pos || !el) return;
    const h = el.offsetHeight;
    const room = window.innerHeight;
    const up = room - pos.below < h + 16 && pos.above >= h + 16;
    const top = room - pos.below >= h + 16 ? pos.below + 8 : up ? pos.above - h - 8 : Math.max(12, room - h - 12);
    el.style.top = `${Math.round(top)}px`;
    el.classList.toggle('is-up', up);
  }, [open, pos, view, cursor]);
  const show = () => {
    place();
    const base = dpValid(value) ? value : startYear ? dpIso(startYear, 0, 1) : allowed(today) ? today : (min || today);
    setCursor(base);
    setView(!dpValid(value) && startView === 'years' ? 'years' : 'days');
    setOpen(true);
  };
  const close = (refocus = true) => { setOpen(false); if (refocus) btn.current?.focus(); };
  const pick = (iso) => { if (!allowed(iso)) return; onChange?.(iso); close(); };

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!wrap.current?.contains(e.target) && !pop.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', away);
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return () => { document.removeEventListener('pointerdown', away); window.removeEventListener('scroll', place, true); window.removeEventListener('resize', place); };
  }, [open, place]);
  // Keep keyboard focus on the highlighted day (or month / year).
  useEffect(() => {
    if (!open) return;
    const el = pop.current?.querySelector('[data-focus="true"]');
    el?.focus({ preventScroll: true });
  }, [open, cursor, view]);

  const shown = cursor && dpValid(cursor) ? dpParts(cursor) : dpParts(today);
  const first = dpIso(shown.y, shown.m, 1);
  const lead = dpWeekday(first);
  const daysIn = new Date(Date.UTC(shown.y, shown.m + 1, 0)).getUTCDate();
  const cells = Array.from({ length: Math.ceil((lead + daysIn) / 7) * 7 }, (_, i) => dpAdd(first, i - lead));
  const yearStart = shown.y - (((shown.y % 12) + 12) % 12);

  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (view !== 'days') return;
    const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in moves) { e.preventDefault(); setCursor((c) => dpAdd(c, moves[e.key])); return; }
    if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); setCursor((c) => dpAddMonths(c, (e.key === 'PageUp' ? -1 : 1) * (e.shiftKey ? 12 : 1))); return; }
    if (e.key === 'Home') { e.preventDefault(); setCursor((c) => dpAdd(c, -dpWeekday(c))); return; }
    if (e.key === 'End') { e.preventDefault(); setCursor((c) => dpAdd(c, 6 - dpWeekday(c))); return; }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(cursor); }
  };
  const step = (dir) => {
    if (view === 'days') setCursor((c) => dpAddMonths(c, dir));
    else if (view === 'months') setCursor((c) => dpAddMonths(c, dir * 12));
    else setCursor((c) => dpAddMonths(c, dir * 144));
  };
  const label = view === 'days' ? `${DP_MONTHS[shown.m]} ${shown.y}` : view === 'months' ? String(shown.y) : `${yearStart} – ${yearStart + 11}`;
  const text = dpValid(value) ? formatDate(value, { year: showYear }) : placeholder;

  return (
    <div ref={wrap} className={`pill-select date-picker ${open ? 'is-open' : ''}`}>
      <button
        ref={btn} id={id} type="button" className="pill-select-btn"
        aria-haspopup="dialog" aria-expanded={open} aria-label={ariaLabel ? `${ariaLabel}: ${dpValid(value) ? formatDate(value, { year: showYear }) : 'not set'}` : undefined}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); show(); } }}
      >
        <span className={`pill-select-value${dpValid(value) ? '' : ' is-placeholder'}`}>{text}</span>
        <span className="pill-select-chev date-picker-icon" aria-hidden="true"><CalendarIcon size={13} /></span>
      </button>
      {open && pos && createPortal(
        <div
          ref={pop} className="date-pop" role="dialog" aria-label={ariaLabel || 'Choose a date'} onKeyDown={onKey}
          style={{ left: pos.left, width: pos.width, top: pos.below + 8 }}
        >
          <div className="date-pop-head">
            <button type="button" className="date-pop-nav" aria-label={view === 'days' ? 'Previous month' : view === 'months' ? 'Previous year' : 'Earlier years'} onClick={() => step(-1)}><ChevronLeft size={12} /></button>
            <button type="button" className="date-pop-title" aria-label={view === 'days' ? `${label}: choose a month or year` : view === 'months' ? `${label}: choose a year` : label} onClick={() => setView(view === 'days' ? 'months' : view === 'months' ? 'years' : 'days')}>
              {label} <ChevronDown size={10} aria-hidden="true" />
            </button>
            <button type="button" className="date-pop-nav" aria-label={view === 'days' ? 'Next month' : view === 'months' ? 'Next year' : 'Later years'} onClick={() => step(1)}><ChevronRight size={12} /></button>
          </div>

          {view === 'days' && (
            <div className="date-pop-grid" role="grid" id={gridId} aria-label={label}>
              {DP_DAYS.map((d) => <span key={d} className="date-pop-dow" aria-hidden="true">{d.slice(0, 2)}</span>)}
              {cells.map((iso) => {
                const { m, d } = dpParts(iso);
                const outside = m !== shown.m;
                return (
                  <button
                    key={iso} type="button" role="gridcell" tabIndex={iso === cursor ? 0 : -1} data-focus={iso === cursor}
                    className={`date-pop-day${outside ? ' is-outside' : ''}${iso === today ? ' is-today' : ''}${iso === value ? ' is-picked' : ''}`}
                    aria-selected={iso === value} aria-label={formatDate(iso)} disabled={!allowed(iso)}
                    onClick={() => pick(iso)}
                  >{d}</button>
                );
              })}
            </div>
          )}
          {view === 'months' && (
            <div className="date-pop-list">
              {DP_MONTHS.map((name, m) => (
                <button key={name} type="button" data-focus={m === shown.m} className={`date-pop-cell${m === shown.m ? ' is-picked' : ''}`} onClick={() => { setCursor(dpIso(shown.y, m, Math.min(shown.d, new Date(Date.UTC(shown.y, m + 1, 0)).getUTCDate()))); setView('days'); }}>{name.slice(0, 3)}</button>
              ))}
            </div>
          )}
          {view === 'years' && (
            <div className="date-pop-list">
              {Array.from({ length: 12 }, (_, i) => yearStart + i).map((y) => (
                <button key={y} type="button" data-focus={y === shown.y} className={`date-pop-cell${y === shown.y ? ' is-picked' : ''}`} onClick={() => { setCursor(dpIso(y, shown.m, Math.min(shown.d, new Date(Date.UTC(y, shown.m + 1, 0)).getUTCDate()))); setView('months'); }}>{y}</button>
              ))}
            </div>
          )}

          <div className="date-pop-foot">
            {allowed(today) && <button type="button" className="date-pop-link" onClick={() => pick(today)}>Today</button>}
            {view !== 'days' && <button type="button" className="date-pop-link" onClick={() => setView('days')}>Back to days</button>}
            {clearable && dpValid(value) && <button type="button" className="date-pop-link is-clear" onClick={() => { onChange?.(''); close(); }}>Clear</button>}
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
