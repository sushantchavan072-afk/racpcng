import { club, clubFacts, coreMembers, stats, values } from '../../data/club';
import { PageHero, Photo, Section, Stats, MemberGrid, ButtonLink } from '../../components/site';
import FamilyOrbit from '../../components/family-orbit';

export const metadata = { title: 'About', description: 'The story of Rotaract Club of Pune Camp Next Gen: who we are, what we stand for and how the club began.' };

export default function About() {
  return (
    <>
      <PageHero tone="cream" eyebrow="Our story" title={<>A circle of <em>quiet devotion</em></>} lead={club.intro}
        aside={<p className="hero-stat"><b>{club.charteredOn.split(' ').pop()}</b><span>Chartered in {club.charteredOn}, {club.district}</span></p>}>
        <ButtonLink href="/events">Discover our work</ButtonLink>
      </PageHero>

      <Section tone="light" eyebrow="Our principles" title="Three principles, held dearly">
        <ul className="manifesto">{values.map((v) => <li key={v.title}><h3>{v.title}</h3><p>{v.body}</p></li>)}</ul>
      </Section>

      <Stats stats={stats} />

      <section className="split">
        <Photo src="together.jpg" className="split__photo photo--table" label="Members together" />
        <div className="prose">
          <p className="eyebrow">Our story</p>
          <h2>A young club in the oldest part of the city</h2>
          <p>The club was chartered in {club.charteredOn} by a handful of friends who kept meeting at the same café in Camp and kept asking the same question: why do so few people our age know what Rotaract is?</p>
          <p>We plan around exams and office hours, keep meetings short, and put every new member on a project in their first month.</p>
          <ButtonLink href="/join">Request an invitation</ButtonLink>
        </div>
      </section>

      <Section tone="light" eyebrow="Charter facts" title="The particulars">
        <dl className="facts facts--light facts--split">{clubFacts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Section>

      <Section eyebrow={`Rotaract year ${club.rotaractYear}`} title="The core team">
        <MemberGrid members={coreMembers.slice(0, 4)} />
        <ButtonLink href="/teams">Meet every member</ButtonLink>
      </Section>

      <Section tone="light" eyebrow="The Rotary family" title="Rotary, Rotaract and Interact" lead="Every Rotaract club is sponsored by a Rotary club; Interact welcomes the school years. One family, across generations.">
        <FamilyOrbit crest="/images/logos/club-crest.png" />
      </Section>

    </>
  );
}
