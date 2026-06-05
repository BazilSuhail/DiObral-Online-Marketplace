import { useRef } from 'react';
import { REDUCED, gsap, useGSAP } from '../../lib/motion.js';
import { artSrc } from '../../lib/art.js';

const TOP_BAND = [
  { art: 'D1', s: 84, o: 6, sp: 1.2 },
  { art: 'D2', s: 64, o: 40, sp: 0.6 },
  { art: 'D3', s: 92, o: 0, sp: 1.6 },
  { art: 'D4', s: 70, o: 50, sp: 0.8 },
  { art: 'D5', s: 88, o: 14, sp: 1.3 },
  { art: 'D6', s: 66, o: 44, sp: 0.7 },
  { art: 'D7', s: 90, o: 4, sp: 1.5 },
  { art: 'D8', s: 72, o: 36, sp: 0.9 },
];

const BOTTOM_BAND = [
  { art: 'D9', s: 74, o: 30, sp: 0.9 },
  { art: 'D10', s: 90, o: 0, sp: 1.4 },
  { art: 'D11', s: 66, o: 46, sp: 0.7 },
  { art: 'D12', s: 86, o: 10, sp: 1.2 },
  { art: 'D13', s: 70, o: 40, sp: 0.8 },
  { art: 'D14', s: 92, o: 6, sp: 1.6 },
  { art: 'D15', s: 64, o: 36, sp: 0.6 },
  { art: 'D16', s: 84, o: 16, sp: 1.3 },
];

// The bottom band offsets its avatars from the bottom edge, the top band from the top.
const AVATAR_BASE = 'avatar aspect-[1] flex-none w-[calc(var(--s)_*_var(--k)_*_1px)] rounded-[24%] [box-shadow:var(--shadow-card)] relative overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover';
const AVATAR_TOP = `${AVATAR_BASE} mt-[calc(var(--o)_*_var(--k)_*_1px)]`;
const AVATAR_BOTTOM = `${AVATAR_BASE} mb-[calc(var(--o)_*_var(--k)_*_1px)]`;

function Avatars({ items, bottom }) {
  return items.map((a) => {
    const { src, srcSet } = artSrc(a.art);
    return (
      <span
        className={bottom ? AVATAR_BOTTOM : AVATAR_TOP}
        key={a.art}
        style={{ '--s': a.s, '--o': a.o, '--sp': a.sp }}
      >
        <img src={src} srcSet={srcSet} sizes="140px" alt="" loading="lazy" decoding="async" />
      </span>
    );
  });
}

export default function People() {
  const sectionRef = useRef(null);
  // Spec 4.3: bands drift sideways, avatars move by their --sp.
  useGSAP(
    () => {
      if (REDUCED) return;
      const root = sectionRef.current;
      const st = () => ({ trigger: root, start: 'top bottom', end: 'bottom top', scrub: true });
      gsap.fromTo(root.querySelector('.people__band--top'), { xPercent: 4 }, { xPercent: -5, ease: 'none', scrollTrigger: st() });
      gsap.fromTo(root.querySelector('.people__band--bottom'), { xPercent: -5 }, { xPercent: 4, ease: 'none', scrollTrigger: st() });
      for (const el of gsap.utils.toArray('.avatar', root)) {
        const sp = parseFloat(el.style.getPropertyValue('--sp')) || 1;
        gsap.fromTo(el, { y: 36 * sp }, { y: -36 * sp, ease: 'none', scrollTrigger: st() });
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      className="my-6 lg:my-14 people py-[clamp(48px,8vh,100px)] overflow-clip [--k:1] min-[1500px]:[--k:1.25] min-[2000px]:[--k:1.5] [@media(width<=820px)]:[--k:0.62] [@media(width<=820px)]:pt-[calc(var(--section-y)_*_0.4)] [@media(width<=820px)]:pb-[var(--section-y)]"
      id="people"
      ref={sectionRef}
    >
      <div
        className="people__band--top flex w-[116vw] h-[calc(150px_*_var(--k))] [@media(width<=820px)]:h-[100px] justify-around items-start -ml-[8vw]"
        aria-hidden="true"
      >
        <Avatars items={TOP_BAND} />
      </div>
      <div className="text-center py-[clamp(28px,6vh,64px)] [@media(width<=820px)]:py-[20px] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto">
        <svg className="w-[28px] h-[28px] text-[var(--cobalt)] mt-0 mx-auto mb-[16px]" aria-hidden="true"><use href="/home/sprite.svg#i-mark" /></svg>
        <h2 className="split text-[length:var(--fs-h2)] font-medium leading-[1.04] tracking-[-0.035em] text-balance">
          There's a store
          <br />
          for you here.
        </h2>
        <p className="reveal mx-auto mt-[22px] max-w-[44ch] text-[length:var(--fs-body)] text-[color:var(--muted)]">An open circle of shoppers and stores who follow, rate and review.</p>
      </div>
      <div
        className="people__band--bottom flex w-[116vw] h-[calc(150px_*_var(--k))] [@media(width<=820px)]:h-[100px] justify-around items-end -ml-[8vw]"
        aria-hidden="true"
      >
        <Avatars items={BOTTOM_BAND} bottom />
      </div>
    </section>
  );
}
