import { AnimatedIcon } from './ui/animated-icon';

const base = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

/** The eight-point star used as the club mark. */
export function Star({ size = 48, width = 1.6 }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 48 48" strokeWidth={width}>
      <path d="M24 2v44M2 24h44M8.4 8.4l31.2 31.2M39.6 8.4L8.4 39.6" />
    </svg>
  );
}

/** A line icon from the 21st.dev Animated Icon set (Cojeev, MIT): it moves when its link or button is hovered or focused. */
export const Icon = ({ name, size = 20, preset }) => (
  <AnimatedIcon name={name} preset={preset} aria-hidden="true" style={{ width: size, height: size, strokeWidth: 1.5 }} />
);
export const ArrowUpRight = ({ size = 16 }) => <Icon name="arrow-up-right" size={size} />;
export const Plus = ({ size = 22 }) => (
  <svg {...base} width={size} height={size} viewBox="0 0 22 22" strokeWidth={1.4}><path d="M11 3v16M3 11h16" /></svg>
);
export const Play = ({ size = 18 }) => <Icon name="play" size={size} />;
export const Menu = ({ open }) => (
  <svg {...base} width={26} height={26} viewBox="0 0 26 26" strokeWidth={1.3}>
    {open ? <path d="M5 5l16 16M21 5L5 21" /> : <path d="M3 5h20M9 13h14M3 21h20" />}
  </svg>
);
export const QuoteMark = () => (
  <svg width={28} height={24} viewBox="0 0 28 24" fill="currentColor" aria-hidden><path d="M0 24V13C0 5.6 3.4 1.3 10 0l1.2 3C7.5 4.3 5.9 6.7 5.7 10H11v14H0zm16 0V13c0-7.4 3.4-11.7 10-13l1.2 3c-3.7 1.3-5.3 3.7-5.5 7H27v14H16z" /></svg>
);

