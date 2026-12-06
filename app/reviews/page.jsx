import { reviews } from '../../data/club';
import { PageHero, Section } from '../../components/site';
import { QuoteMark } from '../../components/icons';
import Form from '../../components/form';

export const metadata = { title: 'Reviews', description: 'What members, partners and volunteers say about working with the club.' };

export default function Reviews() {
  return (
    <>
      <PageHero tone="cream" eyebrow="Testimonials" title={<>Kind <em>words</em></>} lead="Reflections from our members, volunteers and the partners we are honoured to serve beside." />
      {reviews.length > 0 ? (
        <>
          <figure className="pull-quote">
            <QuoteMark />
            <blockquote>{reviews[0].quote}</blockquote>
            <figcaption>{reviews[0].name}<span>{reviews[0].role}</span></figcaption>
          </figure>
          {reviews.length > 1 && (
            <Section tone="light">
              <ul className="masonry">
                {reviews.slice(1).map((r) => (
                  <li key={r.quote}><figure><blockquote>{r.quote}</blockquote><figcaption>{r.name}<span>{r.role}</span></figcaption></figure></li>
                ))}
              </ul>
            </Section>
          )}
        </>
      ) : (
        <figure className="pull-quote">
          <QuoteMark />
          <blockquote>The first words on this page could be yours.</blockquote>
          <figcaption>Write to us below; we publish only what you permit.</figcaption>
        </figure>
      )}
      <section className="split split--top" id="share">
        <div className="prose">
          <p className="eyebrow">Your reflection</p>
          <h2>Shared a moment with us? We would love to hear</h2>
          <p>We publish only the words you permit us to share, under the name you choose.</p>
        </div>
        <Form title="Your words" subject="Review" submitLabel="Share my words" fields={[
          { name: 'name', label: 'Name to show', required: true },
          { name: 'role', label: 'Member, volunteer or partner?', options: ['Member', 'Volunteer', 'Partner', 'Participant'] },
          { name: 'quote', label: 'Your review', rows: 5, required: true, minLength: 20 },
        ]} />
      </section>
    </>
  );
}
