import { club } from '../../data/club';
import LegalPage from '../../components/legal';

export const metadata = { title: 'Privacy policy', description: 'How the club collects, uses and protects the information you share through this website.' };

export default function Privacy() {
  return (
    <LegalPage eyebrow="Privacy policy" title="How we handle your details" lead="Plain-language notes on what this website collects and what the club does with it." sections={[
      ['What we collect', 'Only what you type into a form on this site: your name, email, phone number and message when you apply, enquire, share a review or contact us.'],
      ['How we use it', 'Only to reply to you and process your application or enquiry. We do not sell your details or share them outside the club, except where a project partner needs them to arrange something you asked for.'],
      ['How it is sent and stored', 'A form either opens your own email app with the message ready to send, or delivers it through a form service to the club inbox. Messages are kept only as long as they are needed.'],
      ['Your choices', <>You can ask us to show, correct or delete your details at any time by writing to <a href={`mailto:${club.email}`}>{club.email}</a>.</>],
    ]} />
  );
}
