'use client';

import { useRef } from 'react';

/** One question: opens while a mouse rests on it; a tap or the keyboard still toggles it as usual. */
export function FaqItem({ q, a }) {
  const hovered = useRef(false);
  const onHover = (e) => {
    if (e.pointerType !== 'mouse') return;
    hovered.current = e.type === 'pointerenter';
    e.currentTarget.open = hovered.current;
  };
  return (
    <details onPointerEnter={onHover} onPointerLeave={onHover}>
      {/* A mouse click on an item the hover already opened would only shut it again. */}
      <summary onClick={(e) => { if (hovered.current && e.detail > 0) e.preventDefault(); }}>{q}</summary>
      <p>{a}</p>
    </details>
  );
}
