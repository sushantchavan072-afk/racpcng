import { initials, memberSlug } from '../data/club';

/** A member photo from public/images/team/<slug>.jpg; the initials underneath show until the photo is added. */
export function Avatar({ member, className = 'avatar' }) {
  return (
    <span className={className} role="img" aria-label={member.name}>
      <span aria-hidden="true">{initials(member.name)}</span>
      <i style={{ '--img': `url(/images/team/${memberSlug(member.name)}.jpg)` }} />
    </span>
  );
}
