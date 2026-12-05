import Link from 'next/link';
import { club, NAV, dateParts, upcomingEvents } from '../data/club';
import { Star, ArrowUpRight } from './icons';
import { Socials } from './header';

/** A photo slot: shows public/images/<src> over a warm gradient, so a missing file still looks intended. */
export function Photo({ src, className = '', children, label }) {
  return (
    <div className={`photo ${className}`} style={{ '--img': `url(/images/${src})` }} role={label ? 'img' : undefined} aria-label={label}>
      {children}
    </div>
  );
}

/** Dark title band for inner pages (the header sits on top of it). */
export function PageHero({ eyebrow, title, children }) {
  return (
    <section className="page-hero">
      <div className="page-hero__inner">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display">{title}</h1>
        {children && <p className="page-hero__lead">{children}</p>}
      </div>
    </section>
  );
}

export function EventList({ events, title = 'Upcoming', empty = 'New dates are on the way. Follow us to hear first.' }) {
  const [first, ...rest] = events;
  return (
    <section className="upcoming" aria-labelledby="upcoming-title">
      <div className="upcoming__dark">
        <h2 id="upcoming-title" className="upcoming__title">{title}</h2>
        {first ? <EventRow event={first} /> : <p className="upcoming__empty">{empty}</p>}
      </div>
      {rest.length > 0 && (
        <ul className="upcoming__light">
          {rest.map((e) => <li key={e.date + e.title}><EventRow event={e} /></li>)}
        </ul>
      )}
    </section>
  );
}

function EventRow({ event }) {
  const { day, month, year } = dateParts(event.date);
  return (
    <article className="event">
      <time className="event__date" dateTime={event.date}>
        <b>{day}</b>{month}{year !== new Date().getFullYear() && <small> {year}</small>}
      </time>
      <h3 className="event__title">{event.title}</h3>
      <p className="event__time">{[event.place, event.time].filter(Boolean).join(' · ')}</p>
    </article>
  );
}

export function NextMeetingCard() {
  const next = upcomingEvents()[0];
  return (
    <div className="card-white">
      <h2 className="card-white__title">{next ? next.title.split('|')[0].trim() : 'Weekly Club Meeting'}</h2>
      <p className="card-white__meta">
        {next ? `${dateParts(next.date).month} ${dateParts(next.date).day}${next.time ? `, ${next.time}` : ''}` : club.meetingPlace}
      </p>
      <Link href="/events" className="link-arrow">Learn more <ArrowUpRight /></Link>
      <span className="card-white__star"><Star size={52} width={1.4} /></span>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <p className="footer__name"><Star size={36} /> {club.name}</p>
          <p className="footer__muted">{club.district} · Sponsored by {club.sponsor}</p>
        </div>
        <Socials />
      </div>
      <div className="footer__bottom">
        <ul>
          {[...NAV, { href: '/join', label: 'Join us' }].map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
        </ul>
        <a href={`mailto:${club.email}`}>{club.email}</a>
        <p className="footer__muted">© {new Date().getFullYear()} {club.name}</p>
      </div>
    </footer>
  );
}
