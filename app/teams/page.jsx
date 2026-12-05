import { club, coreMembers, boardOfDirectors, chairpersons } from '../../data/club';
import { PageHero, Section, MemberGrid, JoinBand } from '../../components/site';

export const metadata = { title: 'Our team' };

export default function Teams() {
  return (
    <>
      <PageHero eyebrow={`Rotaract year ${club.rotaractYear}`} title={<>The people <em>behind it</em></>} lead="A core team, a board with one director per avenue, and chairs who run our long-running projects." />
      <Section tone="light" eyebrow="Core team" title="Leading the year"><MemberGrid members={coreMembers} bios /></Section>
      <Section eyebrow="Board of directors" title="One for every avenue"><MemberGrid members={boardOfDirectors} /></Section>
      <Section tone="light" eyebrow="Chairpersons" title="Keeping projects going"><MemberGrid members={chairpersons} /></Section>
      <JoinBand />
    </>
  );
}
