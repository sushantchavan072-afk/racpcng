import { faqGroups } from '../../data/club';
import { PageHero, Section, Faq } from '../../components/site';

export const metadata = { title: 'FAQs', description: 'Answers to common questions about joining, meetings, fees and service with the club.' };

export default function Faqs() {
  return (
    <>
      <PageHero eyebrow="FAQs" title={<>At your <em>service</em></>} lead="Everything you may wish to know before joining, volunteering or becoming a patron." />
      {faqGroups.map((g, i) => <Section key={g.title} tone={i % 2 ? 'dark' : 'light'} title={g.title}><Faq items={g.items} /></Section>)}
    </>
  );
}
