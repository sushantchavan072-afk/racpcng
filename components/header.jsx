'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { club, ALL_PAGES } from '../data/club';
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from 'react-icons/fa6';
import { Menu, Plus } from './icons';

const SOCIAL = [
  ['instagram', 'Instagram', FaInstagram],
  ['facebook', 'Facebook', FaFacebookF],
  ['linkedin', 'LinkedIn', FaLinkedinIn],
  ['youtube', 'YouTube', FaYoutube],
];

/** The official club lockup (Rotaract Masterbrand Signature, in white) when the file exists, otherwise the star. */
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label={`${club.name}, home`}>
      <Image src="/images/logos/rotary-wheel.png" alt="" width={253} height={252} className="logo__wheel" priority /><span>{club.logoLines[0]}<br />{club.logoLines[1]}</span>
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

/** Phones: a dark sheet with every page, in three groups that open one at a time. */
function MobileMenu({ open, pathname, close }) {
  const here = ALL_PAGES.findIndex(([, links]) => links.some(([, href]) => pathname.startsWith(href)));
  const [picked, setPicked] = useState(null); // [pathname, group] the visitor opened by hand
  const group = picked?.[0] === pathname ? picked[1] : here;
  return (
    <div className={`mnav${open ? ' is-open' : ''}`} id="site-nav" inert={!open} data-lenis-prevent>
      <nav aria-label="All pages">
        <Link className="mnav__home" href="/" onClick={close} aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
        {ALL_PAGES.map(([title, links], i) => (
          <div key={title} className={`mnav__group${group === i ? ' is-open' : ''}`}>
            <button type="button" aria-expanded={group === i} aria-controls={`mnav-${i}`} onClick={() => setPicked([pathname, group === i ? -1 : i])}>
              {title}<Plus size={20} />
            </button>
            <div className="mnav__drop" id={`mnav-${i}`}>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}><Link href={href} onClick={close} aria-current={pathname.startsWith(href) ? 'page' : undefined}>{label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </nav>
      <div className="mnav__foot"><Socials /><Link href="/admin" className="mnav__sign" onClick={close}>Sign in</Link></div>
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
    document.documentElement.classList.add('menu-open');
    return () => { removeEventListener('keydown', onKey); document.documentElement.classList.remove('menu-open'); };
  }, [open]);
  // The home page opens with the large side menu over its hero; after the first screen (and on every other page)
  // the header is a bar that stays at the top.
  const [scrolled, setCompact] = useState(false);
  const compact = scrolled || pathname !== '/';
  // A menu link was followed: keep the groups shut on the new page until the pointer leaves the menu
  // (otherwise the group under the still mouse stays open over the page).
  const [shutOn, setShutOn] = useState(null);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setShutOn(pathname); }
  useEffect(() => { if (document.activeElement?.closest?.('.header__side')) document.activeElement.blur(); }, [pathname]); // the followed link lets go of focus too
  useEffect(() => {
    const onScroll = () => setCompact(scrollY > 160);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <MobileMenu open={open} pathname={pathname} close={() => setOpenOn(null)} />
      <header className={`header${compact ? ' header--compact' : ''}${open ? ' is-open' : ''}`}>
        <Logo />
        <button className="header__toggle" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <Menu />
        </button>
        <div className="header__side">
          <Socials />
          <nav aria-label="Main" data-shut={shutOn === pathname ? '' : undefined} onPointerLeave={() => setShutOn(null)}>
            <ul>
              {/* Computers: every page in three groups, each opening while the mouse rests on it (or keyboard focus is inside). */}
              {ALL_PAGES.map(([title, links]) => (
                <li key={title} className={`navdrop${links.some(([, href]) => pathname.startsWith(href)) ? ' is-here' : ''}`}>
                  <button type="button" className="navdrop__label" aria-haspopup="true">{title}<Plus size={13} /></button>
                  <div className="navdrop__panel">
                    <ul>
                      {links.map(([label, href], i) => (
                        <li key={href} style={{ '--i': i }}><Link href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined}>{label}</Link></li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              <li><Link href="/admin" className="navsign">Sign in</Link></li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
