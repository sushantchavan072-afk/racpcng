import Image from 'next/image';

/**
 * The "together" illustration with its people moving a little: the first one tilts their head in thought, the second
 * talks with their hand, the third nods and writes, and the plant above the fourth sways. Each moving part is cut out
 * of the drawing (public/images/illustrations/together/) and turns about a joint, so the seams stay hidden.
 * Positions are percentages of the 1314 x 514 drawing; still for reduced motion (globals.css).
 */
const D = '/images/illustrations/together/';
const PARTS = [
  // name, [left, top, width] (%), turning point (% of the part), size (px)
  ['head1', [11.035, 39.883, 11.796], [71.6, 94.5], [155, 146]],
  ['hand2', [40.335, 64.202, 7.23], [24.2, 70.9], [95, 86]],
  ['head3', [56.925, 43.191, 9.285], [41.8, 94.5], [122, 128]],
  ['pen3', [55.86, 83.268, 2.816], [75.7, 87.1], [37, 31]],
  ['plant', [77.473, 9.728, 16.591], [47.2, 97.0], [218, 203]],
];

export default function Together() {
  return (
    <div className="together" aria-hidden="true">
      <Image src={`${D}base.png`} alt="" width={1314} height={514} sizes="620px" />
      {PARTS.map(([name, [left, top, width], [ox, oy], [w, h]]) => (
        <Image key={name} src={`${D}${name}.png`} alt="" width={w} height={h} sizes="100px" unoptimized
          className={`together__part together__part--${name}`}
          style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, transformOrigin: `${ox}% ${oy}%` }} />
      ))}
    </div>
  );
}
