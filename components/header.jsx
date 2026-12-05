'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { club, ALL_PAGES } from '../data/club';
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube } from 'react-icons/fa6';
import { Icon, Plus } from './icons';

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

// Phones: a bar along the bottom with the main pages, and "Menu" for the rest.
const TABS = [['/', 'Home', 'house'], ['/about', 'About', 'info'], ['/events', 'Events', 'calendar-days'], ['/contact', 'Contact', 'mail']];

/** Phones: a dark sheet rising from the bottom bar with every page, in three groups that open one at a time. */
function MobileMenu({ open, pathname, close }) {
  const here = ALL_PAGES.findIndex(([, links]) => links.some(([, href]) => pathname.startsWith(href)));
  const [picked, setPicked] = useState(null); // [pathname, group] the visitor opened by hand
  const group = picked?.[0] === pathname ? picked[1] : here;
  return (
    <div className={`mnav${open ? ' is-open' : ''}`} id="site-nav" inert={!open} data-lenis-prevent onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="mnav__sheet">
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
    </div>
  );
}

function TabBar({ open, pathname, toggle, close }) {
  const at = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map(([href, label, icon]) => (
        <Link key={href} href={href} onClick={close} aria-current={!open && at(href) ? 'page' : undefined}><Icon name={icon} size={22} /><span>{label}</span></Link>
      ))}
      <button type="button" aria-expanded={open} aria-controls="site-nav" onClick={toggle}><Icon name={open ? 'x' : 'layout-grid'} size={22} /><span>{open ? 'Close' : 'Menu'}</span></button>
    </nav>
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
  // After the first screen, the header shrinks into a bar that stays at the top.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(scrollY > 160);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <MobileMenu open={open} pathname={pathname} close={() => setOpenOn(null)} />
      <TabBar open={open} pathname={pathname} toggle={() => setOpen(!open)} close={() => setOpenOn(null)} />
      <header className={`header${compact ? ' header--compact' : ''}`}>
        <Logo />
        <div className="header__side">
          <Socials />
          <nav aria-label="Main">
            <ul>
              {/* Computers: every page in three groups, each opening while the mouse rests on it (or keyboard focus is inside). */}
              {ALL_PAGES.map(([title, links]) => (
                <li key={title} className={`navdrop${links.some(([, href]) => pathname.startsWith(href)) ? ' is-here' : ''}`}>
                  <button type="button" className="navdrop__label" aria-haspopup="true">{title}<Plus size={13} /></button>
                  <div className="navdrop__panel">
                    <ul>
                      {links.map(([label, href]) => (
                        <li key={href}><Link href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined}>{label}</Link></li>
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
