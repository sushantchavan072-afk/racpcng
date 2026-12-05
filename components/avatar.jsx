import Image from 'next/image';
import { initials, memberSlug } from '../data/club';
import { imageExists } from '../lib/images';

/** A member photo from public/images/team/<slug>.jpg, or their initials until the photo is added. */
export function Avatar({ member, className = 'avatar', sizes = '240px' }) {
  const src = `team/${memberSlug(member.name)}.jpg`;
  return (
    <span className={className} role="img" aria-label={member.name}>
      {imageExists(src)
        ? <Image src={`/images/${src}`} alt="" fill sizes={sizes} style={{ objectFit: 'cover' }} />
        : <span aria-hidden="true">{initials(member.name)}</span>}
    </span>
  );
}
