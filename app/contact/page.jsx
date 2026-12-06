import Link from 'next/link';
import { club, PERSON_FIELDS } from '../../data/club';
import { PageHero, Section, Faq } from '../../components/site';
import { Socials } from '../../components/header';
import { ArrowUpRight, Icon } from '../../components/icons';
import Form from '../../components/form';

export const metadata = { title: 'Contact', description: 'Write to Rotaract Club of Pune Camp Next Gen. Every message is read and answered by a member of the board.' };

export default function Contact() {
  return (
    <>
      <PageHero tone="paper" eyebrow="Contact" title={<>The <em>concierge</em></>} lead="No queues and no automated replies. Every message reaches the board, and a member answers you personally.">
        <a href={`mailto:${club.email}`} className="mega-link"><span>{club.email.split('@')[0]}</span><span>@{club.email.split('@')[1]} <ArrowUpRight /></span></a>
      </PageHero>
      <Section tone="light">
        <ul className="contact-row">
          <li><Icon name="at-sign" size={28} /><h2>General enquiries</h2><p>For questions about the club, membership, our gatherings or volunteering.</p><a href="#message" className="link-arrow">Write to us <ArrowUpRight /></a></li>
          <li><Icon name="gem" size={28} /><h2>Patronage</h2><p>For schools, houses and organisations who wish to partner with the club.</p><Link href="/sponsorship" className="link-arrow">Explore patronage <ArrowUpRight /></Link></li>
          <li><Icon name="pin" size={28} /><h2>Visit us</h2><p>We gather twice a month at {club.meetingPlace}.</p><a href={club.mapUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">Open map <ArrowUpRight /></a></li>
        </ul>
      </Section>
      <section className="split split--top" id="message">
        <div className="prose">
          <p className="eyebrow">Correspondence</p>
          <h2>However we may be of service</h2>
          <p>{club.phone ? <>You are welcome to call or message the president on <a href={`tel:+91${club.phone}`}>+91 {club.phone}</a>, or follow each project as it unfolds.</> : 'Write to us here, or follow each project as it unfolds on Instagram.'}</p>
          <Socials />
        </div>
        <Form title="Write to us" subject="Website enquiry" fields={[
          ...PERSON_FIELDS.slice(0, 2),
          { name: 'about', label: 'About', options: ['Volunteering', 'Membership', 'Hosting a masterclass', 'Patronage', 'Something else'] },
          { name: 'message', label: 'Your message', rows: 5, required: true, minLength: 10 },
        ]} />
      </section>
      <Section tone="light" eyebrow="FAQs" title="Questions, answered"><Faq columns={2} /></Section>
    </>
  );
}
