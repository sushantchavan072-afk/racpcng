import { avenues } from '../../data/club';
import { PageHero, Section, Cards, JoinBand } from '../../components/site';

export const metadata = { title: 'Avenues of service' };

export default function Avenues() {
  return (
    <>
      <PageHero eyebrow="Serve" title={<>Seven ways to <em>show up</em></>} lead="Every project sits in one of Rotaract’s seven avenues of service. Pick the one that fits you, or try them all." />
      <Section tone="light">
        <Cards items={avenues.map((a) => ({ title: a.name, body: a.text, href: `/avenues/${a.slug}`, cta: a.focus }))} />
      </Section>
      <JoinBand />
    </>
  );
}
