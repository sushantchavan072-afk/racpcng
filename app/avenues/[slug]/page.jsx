import { notFound } from 'next/navigation';
import { avenues, allMembers, events } from '../../../data/club';
import { PageHero, Section, MemberGrid, EventList, JoinBand, ButtonLink } from '../../../components/site';

export const dynamicParams = false;
export const generateStaticParams = () => avenues.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = avenues.find((x) => x.slug === slug);
  return { title: a?.name, description: a?.text };
}

export default async function Avenue({ params }) {
  const { slug } = await params;
  const a = avenues.find((x) => x.slug === slug);
  if (!a) notFound();
  const leads = allMembers.filter((m) => m.role === a.lead);
  const own = events.filter((e) => e.avenue === a.name).sort((x, y) => y.date.localeCompare(x.date));
  return (
    <>
      <PageHero eyebrow={a.focus} title={a.name} lead={a.text}><ButtonLink href="/avenues">Every avenue</ButtonLink></PageHero>
      {leads.length > 0 && <Section tone="light" eyebrow="Led by" title="Avenue director"><MemberGrid members={leads} /></Section>}
      <EventList events={own} title="Initiatives" empty="Projects for this avenue are being planned." />
      <JoinBand />
    </>
  );
}
