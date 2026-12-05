'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { club, NAV, coreMembers } from '../data/club';
import { Star, Menu, ArrowUpRight, Plus, XLogo, Facebook, Instagram } from './icons';
import { Avatar } from './avatar';

const SOCIAL = [
  ['x', 'X', XLogo],
  ['facebook', 'Facebook', Facebook],
  ['instagram', 'Instagram', Instagram],
];

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${club.name}, home`}>
      <Star />
      <span>{club.logoLines[0]}<br />{club.logoLines[1]}</span>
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

/** Two member faces and a plus: the "join the family" cluster from the hero. */
export function JoinFaces() {
  return (
    <div className="faces">
      {coreMembers.slice(0, 2).map((m) => <Avatar key={m.name} member={m} />)}
      <Link href="/join" className="faces__plus" aria-label="Become a member"><Plus /></Link>
    </div>
  );
}

export default function Header() {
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

  return (
    <header className={`header${open ? ' is-open' : ''}`}>
      <Logo />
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
        <Link href="/join" className="header__join">Join us <ArrowUpRight /></Link>
        <JoinFaces />
      </div>
    </header>
  );
}
