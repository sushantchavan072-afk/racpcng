import { club, coreMembers, boardOfDirectors, chairpersons, uniqueMembers } from '../../data/club';
import { PageHero, Section, MemberGrid } from '../../components/site';

export const metadata = { title: 'Our team', description: 'The board, directors and chairs who lead Rotaract Club of Pune Camp Next Gen this year.' };

export default function Teams() {
  return (
    <>
      <PageHero eyebrow={`Rotaract year ${club.rotaractYear}`} title={<>The <em>members</em></>} lead="A core team, a board with a director for every avenue, and chairs who steward our signature initiatives."
        aside={<p className="hero-stat"><b>{uniqueMembers.length}</b><span>People leading the club in {club.rotaractYear}</span></p>} />
      <Section tone="light" eyebrow="The core team" title="Presiding over the year"><MemberGrid members={coreMembers} bios feature /></Section>
      <Section eyebrow="Board of directors" title="A director for every avenue"><MemberGrid members={boardOfDirectors} /></Section>
      <Section tone="light" eyebrow="Chairpersons" title="Stewards of our signature initiatives">
        <ul className="roster">{chairpersons.map((m) => <li key={m.name}>{m.name}<span>{m.role}</span></li>)}</ul>
      </Section>
    </>
  );
}
