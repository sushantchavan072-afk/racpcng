import { avenues, joinCommitments, faqGroups, PERSON_FIELDS } from '../../data/club';
import { PageHero, Section, Cards, Faq } from '../../components/site';
import Form from '../../components/form';

export const metadata = { title: 'Join the club', description: 'How to become a member of Rotaract Club of Pune Camp Next Gen: who can join, what we ask and how to apply.' };

export default function Join() {
  return (
    <>
      <PageHero eyebrow="Membership" title={<>Your <em>invitation</em></>} lead="Membership is open to anyone 18 and over who lives, studies or works in Pune. No campus, no prerequisites; only a generous spirit." />
      <Section tone="light" eyebrow="What we ask" title="Three commitments, gracefully kept"><Cards items={joinCommitments} numbered /></Section>
      <section className="split" id="apply">
        <div className="prose">
          <p className="eyebrow">How it works</p>
          <h2>Apply, meet us twice, and be welcomed</h2>
          <ol>
            <li><strong>Send your application.</strong> It reaches the club directly.</li>
            <li><strong>A personal call.</strong> The secretary reaches out to learn what you hope to create.</li>
            <li><strong>Two gatherings as our guest.</strong> Experience how the club plans and delivers before you commit.</li>
            <li><strong>Induction.</strong> Choose your avenue and take your place on a project team.</li>
          </ol>
          <p>Membership asks four to six hours a month. A modest annual subscription covers district and Rotary International dues.</p>
        </div>
        <Form title="Request an invitation" subject="Membership application" submitLabel="Send my request" fields={[
          ...PERSON_FIELDS,
          { name: 'occupation', label: 'College or work' },
          { name: 'avenue', label: 'Preferred avenue', required: true, options: avenues.map((a) => a.name) },
          { name: 'why', label: 'What draws you to the club?', rows: 4, required: true, minLength: 20 },
        ]} />
      </section>
      <Section tone="light" eyebrow="Membership" title="Before you apply"><Faq items={faqGroups[1].items} /></Section>
    </>
  );
}
