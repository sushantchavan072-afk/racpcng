import { ImageResponse } from 'next/og';
import { club } from '../data/club';

export const alt = club.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  const headline = club.headline.map(([a, b]) => a + b).join(' ');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#1c1918', color: '#efe3c6' }}>
        <div style={{ fontSize: 24, letterSpacing: 8, textTransform: 'uppercase', color: '#8f8780' }}>{club.district}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, letterSpacing: -2 }}>{club.name}</div>
          <div style={{ fontSize: 34, color: '#ffffff' }}>{headline}</div>
        </div>
      </div>
    ),
    size,
  );
}
