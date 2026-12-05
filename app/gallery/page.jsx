import { gallery } from '../../data/club';
import { PageHero, Photo, Section } from '../../components/site';

export const metadata = { title: 'Gallery', description: "Photographs from the club’s service projects and fellowship evenings across Pune." };

export default function Gallery() {
  return (
    <>
      <PageHero eyebrow="Gallery" title={<>Moments, <em>kept</em></>} lead="A private album of our projects, fellowships and evenings together." />
      <Section tone="light">
        <ul className="gallery">
          {gallery.map((g) => (
            <li key={g.src}><figure><Photo src={g.src} className="photo--table" label={g.caption} /><figcaption>{g.caption}</figcaption></figure></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
