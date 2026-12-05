import { faqGroups } from '../../data/club';
import { PageHero, Section, Faq, JoinBand } from '../../components/site';

export const metadata = { title: 'FAQs' };

export default function Faqs() {
  return (
    <>
      <PageHero eyebrow="FAQs" title={<>Questions, <em>answered</em></>} lead="Everything people ask before joining, volunteering or partnering with us." />
      {faqGroups.map((g, i) => <Section key={g.title} tone={i % 2 ? 'dark' : 'light'} title={g.title}><Faq items={g.items} /></Section>)}
      <JoinBand />
    </>
  );
}
