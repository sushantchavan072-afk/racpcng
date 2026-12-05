import { PageHero, Section, Testimonials } from '../../components/site';
import Form from '../../components/form';

export const metadata = { title: 'Reviews' };

export default function Reviews() {
  return (
    <>
      <PageHero eyebrow="Reviews" title={<>In <em>their words</em></>} lead="From members, volunteers and the partners we work with." />
      <Section tone="light"><Testimonials /></Section>
      <section className="split split--top">
        <div className="prose">
          <p className="eyebrow">Share yours</p>
          <h2>Worked with us? Tell us how it went</h2>
          <p>We publish only reviews we have permission to share, with the name you choose.</p>
        </div>
        <Form title="Your review" subject="Review" submitLabel="Send review" fields={[
          { name: 'name', label: 'Name to show', required: true },
          { name: 'role', label: 'Member, volunteer or partner?', options: ['Member', 'Volunteer', 'Partner', 'Participant'] },
          { name: 'quote', label: 'Your review', rows: 5, required: true, minLength: 20 },
        ]} />
      </section>
    </>
  );
}
