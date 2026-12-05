import { avenues, joinCommitments, faqGroups, PERSON_FIELDS } from '../../data/club';
import { PageHero, Section, Cards, Faq } from '../../components/site';
import Form from '../../components/form';

export const metadata = { title: 'Join the club' };

export default function Join() {
  return (
    <>
      <PageHero eyebrow="Join us" title={<>Take your <em>first step</em></>} lead="Membership is open to anyone 18 and over living, studying or working in Pune. There is no campus requirement." />
      <Section tone="light" eyebrow="What we expect" title="Three commitments, nothing hidden"><Cards items={joinCommitments} /></Section>
      <section className="split" id="apply">
        <div className="prose">
          <p className="eyebrow">How it works</p>
          <h2>Apply, meet us twice, get inducted</h2>
          <ol>
            <li><strong>Send the application.</strong> It goes straight to the club.</li>
            <li><strong>A short call.</strong> The secretary gets in touch to talk about what you want to work on.</li>
            <li><strong>Attend two meetings.</strong> See how the club plans and runs projects before you commit.</li>
            <li><strong>Induction.</strong> Pick your avenue and join a project team.</li>
          </ol>
          <p>Plan for four to six hours a month. A small annual subscription covers district and Rotary International dues.</p>
        </div>
        <Form title="Membership application" subject="Membership application" submitLabel="Submit application" fields={[
          ...PERSON_FIELDS,
          { name: 'occupation', label: 'College or work' },
          { name: 'avenue', label: 'Preferred avenue', required: true, options: avenues.map((a) => a.name) },
          { name: 'why', label: 'Why do you want to join?', rows: 4, required: true, minLength: 20 },
        ]} />
      </section>
      <Section tone="light" eyebrow="Membership" title="Before you apply"><Faq items={faqGroups[1].items} /></Section>
    </>
  );
}
