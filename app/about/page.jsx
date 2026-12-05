import { club, clubFacts, coreMembers, stats, values } from '../../data/club';
import { PageHero, Photo, Section, Cards, Stats, MemberGrid, FamilyLogos, JoinBand, ButtonLink } from '../../components/site';

export const metadata = { title: 'About' };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>A family that <em>serves</em></>} lead={club.intro}>
        <ButtonLink href="/events">See our work</ButtonLink>
      </PageHero>

      <Section tone="light" eyebrow="What we stand for" title="Three values, kept simple">
        <Cards items={values} />
      </Section>

      <Stats stats={stats} photo="hero.jpg" />

      <section className="split">
        <Photo src="together.jpg" className="split__photo photo--table" label="Members together" />
        <div className="prose">
          <p className="eyebrow">Our story</p>
          <h2>A young club in the oldest part of the city</h2>
          <p>The club was chartered in {club.charteredOn} by a handful of friends who kept meeting at the same café in Camp and kept asking the same question: why do so few people our age know what Rotaract is?</p>
          <p>We plan around exams and office hours, keep meetings short, and put every new member on a project in their first month.</p>
          <ButtonLink href="/join">Join the club</ButtonLink>
        </div>
      </section>

      <Section tone="light" eyebrow="Charter facts" title="The club on paper">
        <dl className="facts facts--light">{clubFacts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </Section>

      <Section eyebrow={`Rotaract year ${club.rotaractYear}`} title="Meet the core team">
        <MemberGrid members={coreMembers.slice(0, 4)} />
        <ButtonLink href="/teams">Meet everyone</ButtonLink>
      </Section>

      <Section tone="light" eyebrow="The Rotary family" title="Rotary, Rotaract and Interact" lead="Every Rotaract club is sponsored by a Rotary club. Interact is the school-age wing.">
        <FamilyLogos />
      </Section>

      <JoinBand />
    </>
  );
}
