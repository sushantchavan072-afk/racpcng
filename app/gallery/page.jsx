import Link from 'next/link';
import { gallery, events } from '../../data/club';
import { PageHero, Photo, Section } from '../../components/site';

export const metadata = { title: 'Gallery', description: "Photographs from the club’s service projects and fellowship evenings across Pune." };

export default function Gallery() {
  return (
    <>
      <PageHero tone="ink" eyebrow="Gallery" title={<>Moments, <em>kept</em></>} lead="A private album of our projects, fellowships and evenings together." />
      <Section>
        <ul className="bento">
          {gallery.map((g, i) => {
            const event = events.find((e) => g.src === `events/${e.slug}.jpg`); // a photo from an event opens that event
            const figure = <figure><Photo src={g.src} className="photo--table" label={g.caption} sizes={i === 0 ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw'} /><figcaption>{g.caption}</figcaption></figure>;
            return <li key={g.src}>{event ? <Link href={`/events/${event.slug}`} className="bento__link" aria-label={`${g.caption}: the event`}>{figure}</Link> : figure}</li>;
          })}
        </ul>
      </Section>
    </>
  );
}
