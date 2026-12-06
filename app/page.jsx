import Link from 'next/link';
import { club, quote, upcomingEvents, pastEvents, stats, waysToHelp, avenues, reviews, allFaqs } from '../data/club';
import { Photo, EventList, Section, Cards, Stats, Testimonials, Faq, JoinBand, ButtonLink, JoinFaces } from '../components/site';
import { imageExists } from '../lib/images';
import { ArrowUpRight, Play, QuoteMark, Star } from '../components/icons';
import ShootingStars from '../components/shooting-stars';
import Globe from '../components/globe';
import Together from '../components/together';

export const metadata = {
  title: { absolute: `${club.name} | An invitation to serve, beautifully` },
  description: `${club.name} (RACPCNG) is a Rotaract club in Pune: students and young professionals who serve the city, lead and grow together. ${club.district}, sponsored by the ${club.sponsor}.`,
};
export const revalidate = 3600; // re-check hourly so past events leave the Upcoming list

export default function Home() {
  const soon = upcomingEvents();
  return (
    <>
      <section className="hero">
        <div className="hero__sky" aria-hidden="true" />
        <span className="hero__star" aria-hidden="true" />
        <ShootingStars />
        <div className="hero__globe"><Globe className="globe--corner" id="hero" spin={24} all /></div>
        <div className="hero__copy">
          <h1 className="display">
            {club.headline.map(([plain, accent]) => <span key={plain}>{plain}<em>{accent}</em></span>)}
          </h1>
          <p className="hero__sub">{club.subline[0]}<br />{club.subline[1]}</p>
        </div>
        <div className="hero__join">
          <Link href="/join" className="hero__join-link">Join us <ArrowUpRight /></Link>
          <JoinFaces />
        </div>
      </section>

      <section className="strip" aria-label="Highlights">
        <figure className="strip__tile strip__quote">
          <QuoteMark />
          <blockquote><p>{quote.text}</p></blockquote>
          <footer>Service Above Self · Rotary motto</footer>
        </figure>
        {imageExists('together.jpg') && (
          <Photo src="together.jpg" className="strip__tile strip__media" label="Members planning a project together" sizes="(min-width: 900px) 33vw, 100vw">
            {club.videoUrl && (
              <a className="play" href={club.videoUrl} target="_blank" rel="noopener noreferrer" aria-label="Watch the club video"><Play /></a>
            )}
          </Photo>
        )}
        <div className="strip__tile strip__intro">
          <p className="eyebrow">Who we are</p>
          <h2>A circle of young leaders in Pune</h2>
          <p>{club.intro.split(/(?<=\.)\s/)[0]}</p>
          <Link href="/about" className="link-arrow">Our story <ArrowUpRight /></Link>
        </div>
      </section>

      <section className="theme" aria-labelledby="theme-title">
        <p className="eyebrow">Our theme for {club.rotaractYear}</p>
        <h2 id="theme-title" className="theme__name">{club.theme.name}</h2>
        <dl className="theme__lines">
          {club.theme.lines.map(([word, meaning]) => <div key={word}><dt>{word}</dt><dd>{meaning}</dd></div>)}
        </dl>
        <p className="theme__close">{club.theme.close.map((l) => <span key={l}>{l}</span>)}</p>
        <p className="theme__tagline"><Star size={18} width={1.6} /><span>{club.theme.tagline.split(/(?<=\.) /).map((l) => <span key={l}>{l} </span>)}</span><Star size={18} width={1.6} /></p>
      </section>

      {/* nothing coming up: the latest event instead, beside the invitation to say how it went */}
      <EventList events={soon.length ? soon : pastEvents().slice(0, 1)} title={soon.length ? 'Upcoming' : 'Most recent'} empty="The next gathering is being planned. Follow us on Instagram to hear first." aside={(
        <>
          <p className="eyebrow">Been with us?</p>
          <h2>Tell us how it went</h2>
          <p>A project, a meeting or a day of service: a few words from you help the next person decide to join.</p>
          <Link href="/reviews#share" className="link-arrow">Write a review <ArrowUpRight /></Link>
        </>
      )} />

      <Section tone="light" eyebrow="Seven avenues" title={<>The many forms <em>of giving</em></>} lead={club.intro} art={<Together />}>
        <Cards items={avenues.slice(0, 3).map((a) => ({ title: a.name, body: a.text, href: `/avenues/${a.slug}`, icon: a.icon }))} />
        <ButtonLink href="/avenues" dark>Explore every avenue</ButtonLink>
      </Section>

      <Stats stats={stats} />

      <Section eyebrow="Take part" title="Six ways to take part">
        <Cards items={waysToHelp} />
      </Section>

      {reviews.length > 0 && (
        <Section tone="light" eyebrow="Testimonials" title="Kind words">
          <Testimonials />
        </Section>
      )}

      <Section eyebrow="FAQs" title="At your service">
        <Faq items={allFaqs.slice(0, 10)} columns={2} />
      </Section>

      <JoinBand />
    </>
  );
}
