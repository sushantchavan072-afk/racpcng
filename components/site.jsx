import Link from 'next/link';
import Image from 'next/image';
import { club, ALL_PAGES, dateParts, upcomingEvents, reviews, allFaqs, coreMembers, avenues, SITE_URL } from '../data/club';
import { ArrowUpRight, Icon, QuoteMark, Plus } from './icons';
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
/** Where this page sits in the site (crumbs: [[label, href], ...], the page itself last), for people and search engines. */
function Crumbs({ crumbs }) {
  const trail = [['Home', '/'], ...crumbs];
  const jsonLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(href && { item: SITE_URL + href }) })) };
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <ol>{trail.map(([name, href], i) => <li key={name}>{href && i < trail.length - 1 ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}</li>)}</ol>
    </nav>
  );
}

export function PageHero({ eyebrow, title, lead, children, tone = 'dark', aside, crumbs }) {
  return (
    <section className={`page-hero page-hero--${tone}${aside ? ' page-hero--aside' : ''}`}>
      <div className="page-hero__inner">
        {crumbs && <Crumbs crumbs={crumbs} />}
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
// art: an illustration beside the heading, on wide screens only (globals.css).
export function Section({ tone = 'dark', eyebrow, title, lead, id, art, children }) {
  const head = (eyebrow || title) && (
    <header className="section__head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="section-title">{title}</h2>}
      {lead && <p className="section__lead">{lead}</p>}
    </header>
  );
  return (
    <section className={`section section--${tone}`} id={id}>
      {art ? <div className="section__top">{head}<div className="section__art">{art}</div></div> : head}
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

/** The avenue a person directs, if any (their role is the avenue's lead). */
const avenueOf = (m) => avenues.find((a) => m.roles?.includes(a.lead));

export function MemberGrid({ members, bios = false, feature = false }) {
  return (
    <ul className={`team${feature ? ' team--feature' : ''}`}>
      {members.map((m) => (
        <li key={m.name}>
          <Avatar member={m} className="team__photo" />
          <p className="team__name">{m.name}</p>
          <p className="team__role">{m.role}</p>
          {avenueOf(m) && <Link className="team__link" href={`/avenues/${avenueOf(m).slug}`}>{avenueOf(m).name} <ArrowUpRight /></Link>}
          {bios && m.bio && <p className="team__bio">{m.bio}</p>}
        </li>
      ))}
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
        {/* The whole message, always open; two columns on wide screens so lines stay readable and the width is used. */}
        <div className="leader__letter">
          <p>{leader.greeting}</p>
          {leader.message.map((p) => <p key={p}>{p}</p>)}
          <p className="leader__signoff">{leader.signoff.map((l) => <span key={l}>{l}</span>)}</p>
        </div>
      </div>
    </article>
  );
}

/** aside: shown in the light half when there is only one event (or none), so it is never left empty. */
export function EventList({ events, title = 'Upcoming', empty = 'The next season is being composed. Follow us to hear first.', aside }) {
  const [first, ...rest] = events;
  return (
    <section className="upcoming" aria-label={title}>
      <div className="upcoming__dark">
        <h2 className="upcoming__title">{title}</h2>
        {first ? <EventRow event={first} /> : <p className="upcoming__empty">{empty}</p>}
      </div>
      {rest.length > 0 ? (
        <ul className="upcoming__light">
          {rest.map((e) => <li key={e.slug}><EventRow event={e} /></li>)}
        </ul>
      ) : (aside || !first) && (
        <div className="upcoming__light upcoming__aside">
          {aside || (
            <>
              <p className="eyebrow">Hear it first</p>
              <h2>New dates go up on Instagram</h2>
              <p>Projects, meetings and fellowship evenings are announced there before anywhere else.</p>
              {club.social.instagram && <a className="link-arrow" href={club.social.instagram} target="_blank" rel="noopener noreferrer">Follow the club <ArrowUpRight /></a>}
            </>
          )}
        </div>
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

/** Closing call to action on most pages. */
// Specks of light drifting up through the band's rays: [left %, delay s, duration s].
const MOTES = [[8, 0, 11], [19, 4, 14], [31, 1.5, 12], [44, 6, 15], [53, 2.5, 10], [61, 8, 13], [70, 0.8, 16], [79, 5, 11], [88, 3, 14], [95, 7, 12]];

export function JoinBand() {
  return (
    <Photo src="hero.jpg" className="join-band photo--hero">
      <span className="join-band__glow" aria-hidden="true" />
      <span className="join-band__motes" aria-hidden="true">{MOTES.map(([x, d, t], i) => <i key={i} style={{ left: `${x}%`, animationDelay: `${d}s`, animationDuration: `${t}s` }} />)}</span>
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
          <p className="footer__name">{club.logoLines[0]}<br />{club.logoLines[1]}</p>
          <p className="footer__muted">RI District 3131</p>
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

