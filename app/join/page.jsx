import { avenues, joinCommitments, faqGroups, PERSON_FIELDS } from '../../data/club';
import { PageHero, Section, Cards, Faq, ButtonLink } from '../../components/site';
import Form from '../../components/form';

export const metadata = { title: 'Join the club', description: 'How to become a member of Rotaract Club of Pune Camp Next Gen: who can join, what we ask and how to apply.' };

export default function Join() {
  return (
    <>
      <PageHero eyebrow="Membership" title={<>Your <em>invitation</em></>} lead="Membership is open to anyone 18 and over who lives, studies or works in Pune. No campus, no prerequisites; only a generous spirit."
        aside={<p className="hero-stat"><b>18+</b><span>Students and young professionals, four to six hours a month</span></p>}>
        <ButtonLink href="#apply">Request an invitation</ButtonLink>
      </PageHero>
      <Section tone="light" eyebrow="What we ask" title="Three commitments, gracefully kept"><Cards items={joinCommitments} numbered /></Section>
      <Section eyebrow="How it works" title="Four steps to the table">
        <ol className="steps">
          <li><h3>Send your application</h3><p>It reaches the club directly, never a mailing list.</p></li>
          <li><h3>A personal call</h3><p>The secretary reaches out to learn what you hope to create.</p></li>
          <li><h3>Two gatherings as our guest</h3><p>See how the club plans and delivers before you commit.</p></li>
          <li><h3>Induction</h3><p>Choose your avenue and take your place on a project team.</p></li>
        </ol>
      </Section>
      <section className="split" id="apply">
        <div className="prose">
          <p className="eyebrow">Apply</p>
          <h2>Apply, meet us twice, and be welcomed</h2>
          <p>Membership asks four to six hours a month. A modest annual subscription covers district and Rotary International dues.</p>
        </div>
        <Form title="Request an invitation" subject="Membership application" submitLabel="Send my request" saveTo="/api/join" fields={[
          ...PERSON_FIELDS.slice(0, 2), { ...PERSON_FIELDS[2], required: true },
          { name: 'occupation', label: 'College or work' },
          { name: 'avenue', label: 'Preferred avenue', required: true, options: avenues.map((a) => a.name) },
          { name: 'why', label: 'What draws you to the club?', rows: 4, required: true, minLength: 20 },
        ]} />
      </section>
      <Section tone="light" eyebrow="Membership" title="Before you apply"><Faq items={faqGroups[1].items} /></Section>
    </>
  );
}
