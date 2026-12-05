import { club } from '../../data/club';
import { PageHero, Photo } from '../../components/site';
import JoinForm from '../../components/join-form';

export const metadata = { title: 'Join us' };

export default function Join() {
  return (
    <>
      <PageHero eyebrow="Join us" title={<>Take your <em>first step</em></>}>
        Rotaract is open to anyone aged 18 and over. Tell us a little about yourself and we will invite you to the next meeting.
      </PageHero>
      <section className="split">
        <Photo src="member.jpg" className="split__photo" label="A club member" />
        <div>
          <JoinForm />
          <p className="footer__muted">Or write to us at <a href={`mailto:${club.email}`}>{club.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
