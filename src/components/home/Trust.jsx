import { useEffect, useRef } from 'react';
import { pauseWhenOffscreen } from '../../lib/observe.js';

const LOGOS = [
  { v: 'a', glyph: 'g-ring', text: 'Northwall' },
  { v: 'b', glyph: 'g-leaf', text: 'Linden & Co' },
  { v: 'c', glyph: null, text: 'ATLAS PRINT' },
  { v: 'd', glyph: 'g-tri', text: 'fieldhouse' },
  { v: 'e', glyph: 'g-twin', text: 'Morrow Studio' },
  { v: 'b', glyph: 'g-arch', text: 'Paperplane' },
  { v: 'c', glyph: null, text: 'KILN WORKS' },
  { v: 'a', glyph: 'g-star', text: 'Ostra' },
];

const LOGO_BASE = 'whitespace-nowrap inline-flex items-center gap-[10px] text-[color:var(--muted)]';
const LOGO_SIZE = 'text-[length:clamp(1.1rem,0.9rem_+_0.7vw,1.6rem)]';
// Per-variant styles. Size lives here (not in LOGO_BASE) because variants c and e override it.
const LOGO_VARIANT = {
  a: `${LOGO_SIZE} tracking-[-0.02em] font-[600]`,
  b: `${LOGO_SIZE} italic font-[500]`,
  c: '[font-family:var(--font-gesso-mono)] tracking-[0.22em] text-[0.78em]',
  d: `${LOGO_SIZE} tracking-[0.02em] font-[400]`,
  e: 'tracking-[0.04em] uppercase text-[0.82em] font-[600]',
};

export default function Trust() {
  const marqueeRef = useRef(null);
  useEffect(() => pauseWhenOffscreen(marqueeRef.current), []);

  return (
    <section className="my-6 lg:my-14 trust py-[clamp(56px,10vh,120px)] [@media(width<=820px)]:py-[var(--section-y)] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto" aria-labelledby="trust-title">
      <h2
        className="tracking-[-0.03em] text-[length:clamp(1.6rem,1.1rem_+_1.6vw,2.75rem)] font-[500]"
        id="trust-title"
      >
        Stocked by our <span className="text-[color:var(--muted)]">partners.</span>
      </h2>
      <p className="text-[color:var(--muted)] text-[length:var(--fs-sm)] mt-[10px]">
        Retailers and brands list their products and bundles on DiObral.
      </p>
      <div
        className="marquee mt-[36px] [@media(width<=820px)]:mt-[24px] flex overflow-hidden [-webkit-mask-image:linear-gradient(90deg,#0000,#000_12%_88%,#0000)] [mask-image:linear-gradient(90deg,#0000,#000_12%_88%,#0000)]"
        ref={marqueeRef}
      >
        <ul className="marquee__track flex shrink-0 items-center gap-[56px] pr-[56px]">
          {LOGOS.map((logo) => (
            <li key={logo.text} className={`${LOGO_BASE} ${LOGO_VARIANT[logo.v]}`}>
              {logo.glyph && (
                <svg aria-hidden="true" className="w-[1.2em] h-[1.2em]">
                  <use href={`/home/sprite.svg#${logo.glyph}`} />
                </svg>
              )}
              {logo.text}
            </li>
          ))}
        </ul>
        <ul className="marquee__track flex shrink-0 items-center gap-[56px] pr-[56px]" aria-hidden="true">
          {LOGOS.map((logo) => (
            <li key={logo.text} className={`${LOGO_BASE} ${LOGO_VARIANT[logo.v]}`}>
              {logo.glyph && (
                <svg className="w-[1.2em] h-[1.2em]">
                  <use href={`/home/sprite.svg#${logo.glyph}`} />
                </svg>
              )}
              {logo.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
