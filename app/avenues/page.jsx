import { avenues } from '../../data/club';
import { PageHero, Section, Cards } from '../../components/site';

export const metadata = { title: 'Avenues of service', description: 'The seven avenues of service through which the club works in Pune, from community service to public image.' };

export default function Avenues() {
  return (
    <>
      <PageHero eyebrow="Service" title={<>Seven avenues <em>of service</em></>} lead="Every initiative belongs to one of Rotaract’s seven avenues. Choose the one that speaks to you, or savour them all." />
      <Section tone="light">
        <Cards items={avenues.map((a) => ({ title: a.name, body: a.text, href: `/avenues/${a.slug}`, cta: a.focus }))} />
      </Section>
    </>
  );
}
