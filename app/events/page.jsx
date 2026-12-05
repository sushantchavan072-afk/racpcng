import Link from 'next/link';
import { upcomingEvents, pastEvents, dateParts } from '../../data/club';
import { PageHero, EventList } from '../../components/site';
import { ArrowUpRight } from '../../components/icons';

export const metadata = { title: 'Events', description: 'Upcoming gatherings, service projects and fellowship evenings of Rotaract Club of Pune Camp Next Gen.' };
export const revalidate = 3600; // re-check hourly so past events move down

export default function Events() {
  const past = pastEvents();
  const [next, ...later] = upcomingEvents();
  const when = next && dateParts(next.date);
  return (
    <>
      <PageHero eyebrow="Calendar" title={<>The season <em>ahead</em></>} lead="Gatherings, initiatives and evenings of fellowship. Your first visit is always on us." />
      {next && (
        <section className="next-event" aria-label="The next gathering">
          <p className="next-event__date">{when.day}<small>{when.month} {when.year}</small></p>
          <div className="next-event__body">
            <p className="eyebrow">The next gathering · {next.avenue}</p>
            <h2>{next.title.split('|').map((t) => t.trim()).join(': ')}</h2>
            <p>{[next.place, next.time].filter(Boolean).join(' · ')}</p>
            <p>{next.summary}</p>
            <Link href={`/events/${next.slug}`} className="btn btn--inline btn--dark">The details <ArrowUpRight /></Link>
          </div>
        </section>
      )}
      <EventList events={later} title="Later this season" empty="The rest of the season is being composed. Follow us to hear first." />
      {past.length > 0 && <EventList events={past} title="Seasons past" />}
    </>
  );
}
