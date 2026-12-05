import { gallery } from '../../data/club';
import { PageHero, Photo, Section } from '../../components/site';

export const metadata = { title: 'Gallery', description: "Photographs from the club’s service projects and fellowship evenings across Pune." };

export default function Gallery() {
  return (
    <>
      <PageHero tone="ink" eyebrow="Gallery" title={<>Moments, <em>kept</em></>} lead="A private album of our projects, fellowships and evenings together." />
      <Section>
        <ul className="bento">
          {gallery.map((g, i) => (
            <li key={g.src}><figure><Photo src={g.src} className="photo--table" label={g.caption} sizes={i === 0 ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw'} /><figcaption>{g.caption}</figcaption></figure></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
