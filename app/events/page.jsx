import { upcomingEvents, pastEvents } from '../../data/club';
import { PageHero, EventList, JoinBand } from '../../components/site';

export const metadata = { title: 'Events' };
export const revalidate = 3600; // re-check hourly so past events move down

export default function Events() {
  const past = pastEvents();
  return (
    <>
      <PageHero eyebrow="Calendar" title={<>The season <em>ahead</em></>} lead="Gatherings, initiatives and evenings of fellowship. Your first visit is always on us." />
      <EventList events={upcomingEvents()} />
      {past.length > 0 && <EventList events={past} title="Seasons past" />}
      <JoinBand />
    </>
  );
}
