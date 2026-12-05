'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { club, NAV } from '../data/club';
import { Star, Menu, XLogo, Facebook, Instagram } from './icons';

const SOCIAL = [
  ['x', 'X', XLogo],
  ['facebook', 'Facebook', Facebook],
  ['instagram', 'Instagram', Instagram],
];

/** The official club lockup from Rotary's Brand Center when the club has added it, otherwise the star. */
export function Logo({ hasClubLogo }) {
  return (
    <Link href="/" className="logo" aria-label={`${club.name}, home`}>
      {hasClubLogo
        ? <img src="/images/logos/club-logo.svg" alt={club.name} className="logo__lockup" /> // eslint-disable-line @next/next/no-img-element
        : <><Star /><span>{club.logoLines[0]}<br />{club.logoLines[1]}</span></>}
    </Link>
  );
}

export function Socials() {
  const links = SOCIAL.filter(([key]) => club.social[key]);
  if (!links.length) return null;
  return (
    <ul className="socials">
      {links.map(([key, label, Icon]) => (
        <li key={key}>
          <a href={club.social[key]} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon /></a>
        </li>
      ))}
    </ul>
  );
}

export default function Header({ hasClubLogo = false }) {
  const pathname = usePathname();
  // The menu remembers the page it was opened on, so moving to another page closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const setOpen = (v) => setOpenOn(v ? pathname : null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpenOn(null);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);
  // After the first screen, the header shrinks into a bar that stays at the top.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(scrollY > 160);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header${compact ? ' header--compact' : ''}${open ? ' is-open' : ''}`}>
      <Logo hasClubLogo={hasClubLogo} />
      <button className="header__toggle" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <Menu open={open} />
      </button>
      <div className="header__side" id="site-nav">
        <Socials />
        <nav aria-label="Main">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} aria-current={pathname.startsWith(n.href) ? 'page' : undefined}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
