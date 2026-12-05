import { club, team } from '../../data/club';
import { PageHero, Photo } from '../../components/site';
import { Avatar } from '../../components/avatar';

export const metadata = { title: 'About' };

const FACTS = [
  ['Club', club.name],
  ['Based in', club.town],
  ['District', club.district],
  ['Sponsored by', club.sponsor],
  ['Parent organisation', 'Rotary International'],
];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>A family that <em>serves</em></>}>{club.intro}</PageHero>
      <section className="split">
        <Photo src="together.jpg" className="split__photo photo--table" label="Members together" />
        <dl className="facts">
          {FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </section>
      <section className="section-light">
        <h2 className="section-title">Our team</h2>
        <ul className="team">
          {team.map((m) => (
            <li key={m.photo}>
              <Avatar member={m} className="team__photo" />
              <p className="team__name">{m.name}</p>
              <p className="team__role">{m.role}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
