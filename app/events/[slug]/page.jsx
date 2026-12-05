import Link from 'next/link';
import { notFound } from 'next/navigation';
import { avenues, events, formatDate, isPast } from '../../../data/club';
import { PageHero, Photo, Section, JoinBand, ButtonLink } from '../../../components/site';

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
  const facts = [['Date', formatDate(e.date)], ['Time', e.time], ['Venue', e.place], ['Avenue', avenue && <Link href={`/avenues/${avenue.slug}`}>{avenue.name}</Link>]];
  return (
    <>
      <PageHero eyebrow={isPast(e) ? 'Past event' : 'Upcoming event'} title={e.title} lead={e.summary}>
        {isPast(e) ? <ButtonLink href="/events">The full calendar</ButtonLink> : <ButtonLink href="/contact">Reserve your place</ButtonLink>}
      </PageHero>
      <section className="split">
        <Photo src={`events/${e.slug}.jpg`} className="split__photo" label={e.title} />
        <dl className="facts">{facts.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      {(e.outcomes || e.report) && (
        <Section tone="light" eyebrow="The report" title="An account of the day">
          {e.outcomes && <dl className="outcomes">{e.outcomes.map(([v, l]) => <div key={l} className="tile"><dd>{v}</dd><dt>{l}</dt></div>)}</dl>}
          {e.report && <div className="prose"><p>{e.report}</p></div>}
        </Section>
      )}
      <JoinBand />
    </>
  );
}
