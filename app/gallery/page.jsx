import { gallery } from '../../data/club';
import { PageHero, Photo, Section, JoinBand } from '../../components/site';

export const metadata = { title: 'Gallery' };

export default function Gallery() {
  return (
    <>
      <PageHero eyebrow="Gallery" title={<>Moments that <em>stayed</em></>} lead="Photographs from our projects, fellowships and meetings." />
      <Section tone="light">
        <ul className="gallery">
          {gallery.map((g) => (
            <li key={g.src}><figure><Photo src={g.src} className="photo--table" label={g.caption} /><figcaption>{g.caption}</figcaption></figure></li>
          ))}
        </ul>
      </Section>
      <JoinBand />
    </>
  );
}
