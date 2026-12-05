import Link from 'next/link';
import { club, quote, upcomingEvents, stats, waysToHelp, avenues } from '../data/club';
import { Photo, EventList, NextMeetingCard, Section, Cards, Stats, Testimonials, Faq, JoinBand, ButtonLink, Marquee } from '../components/site';
import { JoinFaces } from '../components/header';
import { ArrowUpRight, Play, QuoteMark } from '../components/icons';

export const metadata = { title: { absolute: `${club.name} | An invitation to serve, beautifully` } };
export const revalidate = 3600; // re-check hourly so past events leave the Upcoming list

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo src="hero.jpg" className="hero__photo photo--hero" label="Club members at a service project" />
        <div className="spotlight" aria-hidden="true" />
        <div className="hero__copy">
          <div className="mobile-only"><JoinFaces /></div>
          <h1 className="display">
            {club.headline.map(([plain, accent]) => <span key={plain}>{plain}<em>{accent}</em></span>)}
          </h1>
          <p className="hero__sub">{club.subline[0]}<br />{club.subline[1]}</p>
          <Link href="/join" className="btn mobile-only">Join us <ArrowUpRight /></Link>
        </div>
      </section>

      <Marquee />

      <section className="strip" aria-label="Highlights">
        <figure className="testimonial">
          <figcaption className="testimonial__name">{quote.name}<span>{quote.role}</span></figcaption>
          <Photo src="member.jpg" className="testimonial__photo" label="A club member" />
          <blockquote className="testimonial__quote"><QuoteMark /><p>{quote.text}</p></blockquote>
        </figure>
        <Photo src="together.jpg" className="strip__video photo--table" label="Members planning a project together">
          {club.videoUrl && (
            <a className="play" href={club.videoUrl} target="_blank" rel="noopener noreferrer" aria-label="Watch the club video"><Play /></a>
          )}
        </Photo>
        <NextMeetingCard />
      </section>

      <EventList events={upcomingEvents()} />

      <Section tone="light" eyebrow="Seven avenues" title={<>The many forms <em>of giving</em></>} lead={club.intro}>
        <Cards items={avenues.slice(0, 3).map((a) => ({ title: a.name, body: a.text, href: `/avenues/${a.slug}` }))} />
        <ButtonLink href="/avenues" dark>Explore every avenue</ButtonLink>
      </Section>

      <Stats stats={stats} />

      <Section eyebrow="Take part" title="Six ways to take part">
        <Cards items={waysToHelp} />
      </Section>

      <Section tone="light" eyebrow="Testimonials" title="Kind words">
        <Testimonials />
      </Section>

      <Section eyebrow="FAQs" title="At your service">
        <Faq />
      </Section>

      <JoinBand />
    </>
  );
}
