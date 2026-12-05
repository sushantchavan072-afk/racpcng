import Link from 'next/link';
import Image from 'next/image';
import { club, ALL_PAGES, FAMILY_LOGOS, dateParts, upcomingEvents, reviews, allFaqs, coreMembers } from '../data/club';
import { Star, ArrowUpRight, Icon, QuoteMark, Plus } from './icons';
import { Socials } from './header';
import { Avatar } from './avatar';
import { FaqItem } from './ui/faq-item';
import { imageExists } from '../lib/images';

/** A photo slot: public/images/<src> when the file exists, otherwise a warm gradient with no image request. */
export function Photo({ src, className = '', children, label, sizes = '100vw', priority = false }) {
  const has = imageExists(src);
  return (
    <div className={`photo ${className}`} role={!has && label ? 'img' : undefined} aria-label={!has ? label : undefined}>
      {has && <Image src={`/images/${src}`} alt={label ?? ''} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />}
      {children}
    </div>
  );
}

/** Two member faces and a plus: the "join the family" cluster on the home hero. */
export function JoinFaces() {
  return (
    <div className="faces">
      {coreMembers.slice(0, 2).map((m) => <Avatar key={m.name} member={m} sizes="52px" />)}
      <Link href="/join" className="faces__plus" aria-label="Become a member"><Plus /></Link>
    </div>
  );
}

/** Title band for inner pages (the header sits on top of it). tone: dark, cream or paper; aside: a second column on wide screens. */
export function PageHero({ eyebrow, title, lead, children, tone = 'dark', aside }) {
  return (
    <section className={`page-hero page-hero--${tone}${aside ? ' page-hero--aside' : ''}`}>
      <div className="page-hero__inner">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display">{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
      {aside && <div className="page-hero__aside">{aside}</div>}
    </section>
  );
}

/** A full-width band. tone: dark (default), light or cream. */
export function Section({ tone = 'dark', eyebrow, title, lead, id, children }) {
  return (
    <section className={`section section--${tone}`} id={id}>
      {(eyebrow || title) && (
        <header className="section__head">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && <h2 className="section-title">{title}</h2>}
          {lead && <p className="section__lead">{lead}</p>}
        </header>
      )}
      {children}
    </section>
  );
}

export function ButtonLink({ href, children, dark }) {
  return <Link href={href} className={`btn btn--inline${dark ? ' btn--dark' : ''}`}>{children} <ArrowUpRight /></Link>;
}

/** Cards for any list of { title, body, href?, cta? }; numbered only for ordered lists. */
export function Cards({ items, numbered = false }) {
  return (
    <ol className="cards">
      {items.map((c, i) => (
        <li key={c.title} className="card">
          {numbered && <span className="tile">{String(i + 1).padStart(2, '0')}</span>}
          {c.icon && <span className="card__icon"><Icon name={c.icon} size={30} /></span>}
          <h3>{c.title}</h3>
          <p>{c.body}</p>
          {c.href && <Link href={c.href} className="link-arrow">{c.cta ?? 'Discover'} <ArrowUpRight /></Link>}
        </li>
      ))}
    </ol>
  );
}

/** A dark band of large numbers. */
export function Stats({ stats }) {
  return (
    <div className="stats">
      <dl className="stats__grid">
        {stats.map((s) => <div key={s.label} className="stats__item"><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
      </dl>
    </div>
  );
}

export function Faq({ items = allFaqs.slice(0, 5), columns = 1 }) {
  const list = (part) => <div className="faq">{part.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}</div>;
  if (columns === 1) return list(items);
  const half = Math.ceil(items.length / 2);
  return <div className="faq-cols">{list(items.slice(0, half))}{list(items.slice(half))}</div>;
}

export function Testimonials({ items = reviews }) {
  return (
    <ul className="quotes">
      {items.map((r) => (
        <li key={r.quote}>
          <figure>
            <QuoteMark />
            <blockquote>{r.quote}</blockquote>
            <figcaption>{r.name}<span>{r.role}</span></figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function MemberGrid({ members, bios = false, feature = false }) {
  return (
    <ul className={`team${feature ? ' team--feature' : ''}`}>
      {members.map((m) => (
        <li key={m.name}>
          <Avatar member={m} className="team__photo" />
          <p className="team__name">{m.name}</p>
          <p className="team__role">{m.role}</p>
          {bios && m.bio && <p className="team__bio">{m.bio}</p>}
        </li>
      ))}
    </ul>
  );
}

export function FamilyLogos() {
  return (
    <ul className="logos">
      {FAMILY_LOGOS.map((l) => {
        const img = <Image src={l.src} alt={l.alt} width={l.w} height={l.h} sizes="240px" />;
        return <li key={l.src}>{l.href ? <Link href={l.href}>{img}</Link> : img}</li>;
      })}
    </ul>
  );
}

/** A Rotary leader's photo, theme and message, the long message folded away. */
export function LeaderMessage({ leader }) {
  return (
    <article className="leader">
      <div className="leader__side">
        <Image src={leader.photo} alt={leader.name} width={480} height={600} sizes="(max-width: 900px) 100vw, 30vw" className="leader__photo" />
        <div className="leader__theme">
          <Image src={leader.themeLogo.src} alt={leader.themeLogo.alt} width={leader.themeLogo.w} height={leader.themeLogo.h} sizes="160px" />
          <p><small>{leader.themeLabel}</small>{leader.theme}</p>
        </div>
      </div>
      <div className="leader__body prose">
        <p className="eyebrow">{leader.short} · {leader.year}</p>
        <h3>{leader.name}</h3>
        <p className="leader__role">{leader.role}</p>
        {leader.highlight && <blockquote>{leader.highlight}</blockquote>}
        <details>
          <summary>Read the message in full</summary>
          <p>{leader.greeting}</p>
          {leader.message.map((p) => <p key={p}>{p}</p>)}
          <p className="leader__signoff">{leader.signoff.map((l) => <span key={l}>{l}</span>)}</p>
        </details>
      </div>
    </article>
  );
}

export function EventList({ events, title = 'Upcoming', empty = 'The next season is being composed. Follow us to hear first.' }) {
  const [first, ...rest] = events;
  return (
    <section className="upcoming" aria-label={title}>
      <div className="upcoming__dark">
        <h2 className="upcoming__title">{title}</h2>
        {first ? <EventRow event={first} /> : <p className="upcoming__empty">{empty}</p>}
      </div>
      {rest.length > 0 && (
        <ul className="upcoming__light">
          {rest.map((e) => <li key={e.slug}><EventRow event={e} /></li>)}
        </ul>
      )}
    </section>
  );
}

function EventRow({ event }) {
  const { day, month, year } = dateParts(event.date);
  const [main, sub] = event.title.split('|').map((t) => t.trim());
  return (
    <article className="event">
      <time className="event__date" dateTime={event.date}>
        <b>{day}</b>{month}{year !== new Date().getFullYear() && <small> {year}</small>}
      </time>
      <h3 className="event__title"><Link href={`/events/${event.slug}`}>{main}{sub && <span className="event__sub">{sub}</span>}</Link></h3>
      <p className="event__time">{[event.place, event.time].filter(Boolean).join(' · ')}</p>
    </article>
  );
}

/** A giant line of text that slides across forever. */
export function Marquee({ words = [club.theme.name, 'Chase the stars', club.shortName, 'Create the legacy', 'Service above self'] }) {
  const line = words.map((w) => <span key={w}>{w}<Star size={40} width={1.6} /></span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">{line}{line}</div>
    </div>
  );
}

/** Closing call to action on most pages. */
export function JoinBand() {
  return (
    <Photo src="hero.jpg" className="join-band photo--hero">
      <div className="join-band__inner">
        <h2 className="display">Leave the world <em>more beautiful</em></h2>
        <div className="join-band__actions">
          <ButtonLink href="/join">Request an invitation</ButtonLink>
          <Link href="/sponsorship" className="btn btn--inline btn--outline">Become a patron <ArrowUpRight /></Link>
        </div>
      </div>
    </Photo>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <p className="footer__name"><Image src="/images/logos/rotary-wheel.png" alt="" width={253} height={252} className="logo__wheel" /> {club.name}</p>
          <p className="footer__muted">{club.district} · Sponsored by the {club.sponsor}</p>
        </div>
        <Socials />
      </div>
      <nav className="footer__cols" aria-label="All pages">
        {ALL_PAGES.map(([group, links]) => (
          <div key={group}>
            <p className="footer__muted">{group}</p>
            <ul>{links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </div>
        ))}
        <div>
          <p className="footer__muted">Correspondence</p>
          <ul>
            <li><a href={`mailto:${club.email}`}>{club.email}</a></li>
            <li><a href={club.mapUrl} target="_blank" rel="noopener noreferrer">{club.meetingPlace}</a></li>
          </ul>
        </div>
      </nav>
      <p className="footer__muted">© {new Date().getFullYear()} {club.name}</p>
    </footer>
  );
}

