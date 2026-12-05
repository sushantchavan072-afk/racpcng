import { upcomingEvents, pastEvents } from '../../data/club';
import { PageHero, EventList, JoinBand } from '../../components/site';

export const metadata = { title: 'Events' };
export const revalidate = 3600; // re-check hourly so past events move down

export default function Events() {
  const past = pastEvents();
  return (
    <>
      <PageHero eyebrow="Events" title={<>Come as you <em>are</em></>} lead="Meetings, drives and fellowships. Everyone is welcome at their first one." />
      <EventList events={upcomingEvents()} />
      {past.length > 0 && <EventList events={past} title="Past events" />}
      <JoinBand />
    </>
  );
}
