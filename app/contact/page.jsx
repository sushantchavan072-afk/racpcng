import Link from 'next/link';
import { club, PERSON_FIELDS } from '../../data/club';
import { PageHero, Section, Faq } from '../../components/site';
import { Socials } from '../../components/header';
import { ArrowUpRight } from '../../components/icons';
import Form from '../../components/form';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact us" title={<>Say <em>hello</em></>} lead="No ticket queue. Messages go straight to the board, and a member replies personally." />
      <Section tone="light">
        <ul className="contact-cards">
          <li><h2>General enquiries</h2><p>Questions about the club, membership, meetings or volunteering.</p><a href={`mailto:${club.email}`} className="link-arrow">{club.email} <ArrowUpRight /></a></li>
          <li><h2>Partnerships</h2><p>Schools, businesses and organisations interested in working with the club.</p><Link href="/sponsorship" className="link-arrow">Sponsorship <ArrowUpRight /></Link></li>
          <li><h2>Meet us</h2><p>We meet twice a month at {club.meetingPlace}.</p><a href={club.mapUrl} target="_blank" rel="noopener noreferrer" className="link-arrow">Open map <ArrowUpRight /></a></li>
        </ul>
      </Section>
      <section className="split split--top" id="message">
        <div className="prose">
          <p className="eyebrow">Get in touch</p>
          <h2>Volunteer, join, partner or just ask</h2>
          <p>Call or WhatsApp the secretary on <a href={`tel:+91${club.phone}`}>+91 {club.phone}</a>, or follow us for every project as it happens.</p>
          <Socials />
        </div>
        <Form title="Let’s chat" subject="Website enquiry" fields={[
          ...PERSON_FIELDS.slice(0, 2),
          { name: 'about', label: 'About', options: ['Volunteering', 'Membership', 'Running a session', 'Partnership', 'Something else'] },
          { name: 'message', label: 'Your message', rows: 5, required: true, minLength: 10 },
        ]} />
      </section>
      <Section tone="light" eyebrow="FAQs" title="Quick answers"><Faq /></Section>
    </>
  );
}
