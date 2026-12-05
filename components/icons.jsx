const base = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

/** The eight-point star used as the club mark. */
export function Star({ size = 48, width = 1.6 }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 48 48" strokeWidth={width}>
      <path d="M24 2v44M2 24h44M8.4 8.4l31.2 31.2M39.6 8.4L8.4 39.6" />
    </svg>
  );
}

export const ArrowUpRight = ({ size = 16 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 16 16" strokeWidth={1.5}><path d="M4 12L12 4M5.5 4H12v6.5" /></svg>
);
export const Plus = ({ size = 22 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 22 22" strokeWidth={1.4}><path d="M11 3v16M3 11h16" /></svg>
);
export const Play = ({ size = 18 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 18 18" strokeWidth={1.5}><path d="M5 3.2v11.6c0 .6.6.9 1.1.6l9-5.8a.7.7 0 000-1.2l-9-5.8C5.6 2.3 5 2.6 5 3.2z" /></svg>
);
export const Menu = ({ open }) => (
  <svg {...base} width={26} height={26} viewBox="0 0 26 26" strokeWidth={1.3}>
    {open ? <path d="M5 5l16 16M21 5L5 21" /> : <path d="M3 5h20M9 13h14M3 21h20" />}
  </svg>
);
export const QuoteMark = () => (
  <svg width={28} height={24} viewBox="0 0 28 24" fill="currentColor" aria-hidden><path d="M0 24V13C0 5.6 3.4 1.3 10 0l1.2 3C7.5 4.3 5.9 6.7 5.7 10H11v14H0zm16 0V13c0-7.4 3.4-11.7 10-13l1.2 3c-3.7 1.3-5.3 3.7-5.5 7H27v14H16z" /></svg>
);

export const XLogo = () => (
  <svg {...base} width={20} height={20} viewBox="0 0 20 20" strokeWidth={1.4}><path d="M3 3l14 14M17 3L3 17M3 3h4l10 14h-4z" /></svg>
);
export const Facebook = () => (
  <svg {...base} width={20} height={20} viewBox="0 0 20 20" strokeWidth={1.4}><path d="M12.5 3.5H11a3 3 0 00-3 3V9H6v3h2v5.5h3V12h2.2l.5-3H11V7a1 1 0 011-1h1.5z" /></svg>
);
export const Instagram = () => (
  <svg {...base} width={20} height={20} viewBox="0 0 20 20" strokeWidth={1.4}><rect x="3" y="3" width="14" height="14" rx="4" /><circle cx="10" cy="10" r="3.2" /><circle cx="14.2" cy="5.8" r=".6" fill="currentColor" /></svg>
);
