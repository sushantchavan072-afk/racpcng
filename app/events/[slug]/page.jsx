import Link from 'next/link';
import { notFound } from 'next/navigation';
import { avenues, club, events, formatDate, isPast, pastEvents, upcomingEvents, SITE_URL } from '../../../data/club';
import { PageHero, Photo, Section, ButtonLink, EventList } from '../../../components/site';

export const dynamicParams = false;
export const revalidate = 3600;
export const generateStaticParams = () => events.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  return { title: e?.title, description: e?.summary };
}

export default async function Event({ params }) {
  const { slug } = await params;
  const e = events.find((x) => x.slug === slug);
  if (!e) notFound();
  const avenue = avenues.find((a) => a.name === e.avenue);
  const facts = [['Date', formatDate(e.date)], ['Time', e.time], ['Venue', e.place], ['Avenue', avenue && <Link href={`/avenues/${avenue.slug}`}>{avenue.name}</Link>], ['With', e.partner]];
  // More to see: the avenue's other events first, then the club's nearest in time; upcoming before past.
  const others = [...upcomingEvents(), ...pastEvents()].filter((x) => x.slug !== e.slug);
  const near = (x) => Math.abs(new Date(x.date) - new Date(e.date));
  const related = [...others.filter((x) => avenue && x.avenue === avenue.name), ...others.filter((x) => !avenue || x.avenue !== avenue.name).sort((a, b) => near(a) - near(b))].slice(0, 3);
  // Lets Google show the event (date, place) in search.
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'Event', name: e.title, description: e.summary, startDate: e.date, url: `${SITE_URL}/events/${e.slug}`,
    eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: e.place || 'Pune', address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressRegion: 'Maharashtra', addressCountry: 'IN' } },
    organizer: { '@type': 'Organization', name: club.name, url: SITE_URL },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <PageHero eyebrow={isPast(e) ? 'Past event' : 'Upcoming event'} title={e.title} lead={e.summary} crumbs={[['Events', '/events'], [e.title]]}>
        {isPast(e) ? <ButtonLink href="/events">The full calendar</ButtonLink> : <ButtonLink href="/contact">Reserve your place</ButtonLink>}
        {e.link && <a href={e.link} target="_blank" rel="noopener noreferrer" className="btn btn--inline">See it on Instagram ↗</a>}
      </PageHero>
      <section className="split">
        <Photo src={`events/${e.slug}.jpg`} className="split__photo" label={e.title} />
        <dl className="facts">{facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      {(e.outcomes || e.report) && (
        <Section tone="light" eyebrow="The report" title="An account of the day">
          {e.outcomes && <dl className="outcomes">{e.outcomes.map(([v, l]) => <div key={l} className="tile"><dd>{v}</dd><dt>{l}</dt></div>)}</dl>}
          {e.report && <div className="prose">{[].concat(e.report).map((t) => <p key={t}>{t}</p>)}</div>}
        </Section>
      )}
      {related.length > 0 && <EventList events={related} title={avenue && related[0].avenue === avenue.name ? `More ${avenue.name}` : 'More from the club'} />}
    </>
  );
}
