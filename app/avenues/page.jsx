import { avenues } from '../../data/club';
import Link from 'next/link';
import { PageHero, Section } from '../../components/site';
import { ArrowUpRight, Icon } from '../../components/icons';

export const metadata = { title: 'Avenues of service', description: 'The seven avenues of service through which the club works in Pune, from community service to public image.' };

export default function Avenues() {
  return (
    <>
      <PageHero eyebrow="Avenues" title={<>Seven avenues <em>of service</em></>} lead="Every initiative belongs to one of Rotaract’s seven avenues. Choose the one that speaks to you, or savour them all." />
      <Section>
        <nav className="index-list" aria-label="Avenues">
          {avenues.map((a) => (
            <Link key={a.slug} href={`/avenues/${a.slug}`}>
              <h2><span className="index-list__icon"><Icon name={a.icon} size={36} /></span><span>{a.name}</span></h2>
              <span className="index-list__meta"><small>{a.focus}</small><p>{a.text}</p></span>
              <span className="index-list__arrow"><ArrowUpRight size={34} /></span>
            </Link>
          ))}
        </nav>
      </Section>
    </>
  );
}
