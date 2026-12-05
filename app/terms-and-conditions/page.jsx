import { club } from '../../data/club';
import LegalPage from '../../components/legal';

export const metadata = { title: 'Terms & conditions', description: "The terms that apply when you use this website or take part in the club’s events." };

export default function Terms() {
  return (
    <LegalPage eyebrow="Terms & conditions" title="Using this website" lead={`The simple terms for using the ${club.name} website.`} sections={[
      ['About this site', `This website is run by ${club.name}, a Rotaract club under Rotary International in ${club.district}. Views expressed here are the club’s own.`],
      ['Information on the site', 'We keep event dates, venues and member details as accurate as we can, but they may change. The secretary confirms final details for every project.'],
      ['Logos and photos', 'The Rotaract, Rotary and Interact logos are trademarks of Rotary International and are used under its brand guidelines. Please do not reuse photos from this site without asking.'],
      ['Forms and sponsorship', 'Sending a form does not create a contract. Sponsorship terms are agreed in writing with the board for each project.'],
      ['Contact', <>Questions about these terms? Write to <a href={`mailto:${club.email}`}>{club.email}</a>.</>],
    ]} />
  );
}
