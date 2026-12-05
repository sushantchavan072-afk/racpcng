import { faqGroups } from '../../data/club';
import { PageHero, Section, Faq } from '../../components/site';

export const metadata = { title: 'FAQs', description: 'Answers to common questions about joining, meetings, fees and service with the club.' };

export default function Faqs() {
  return (
    <>
      <PageHero tone="paper" eyebrow="FAQs" title={<>At your <em>service</em></>} lead="Everything you may wish to know before joining, volunteering or becoming a patron." />
      <Section tone="light">
        <div className="faq-layout">
          <nav aria-label="Topics"><ul>{faqGroups.map((g, i) => <li key={g.title}><a href={`#topic-${i}`}>{g.title}</a></li>)}</ul></nav>
          <div>
            {faqGroups.map((g, i) => (
              <section key={g.title}><h2 id={`topic-${i}`}>{g.title}</h2><Faq items={g.items} /></section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
