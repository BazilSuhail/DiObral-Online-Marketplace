import { useEffect, useRef } from 'react';
import { artSrc } from '../../lib/art.js';
import { REDUCED, gsap } from '../../lib/motion.js';

const SIZES = '(min-width: 821px) 17vw, 45vw';

const WORKS = [
  { art: 'F1', alt: 'White dots on black swelling into a sphere', name: 'Grid Study', meta: 'Wall art · Prints' },
  { art: 'F2', alt: 'Rainbow ribbon folding across deep violet', name: 'Spectrum Fold', meta: 'Wall art · Posters' },
  { art: 'F3', alt: 'Shards of red, blue and yellow paper bursting outward', name: 'Burst No. 4', meta: 'Decor · Collage' },
  { art: 'F4', alt: 'Painted rider on a rearing red horse', name: 'Night Rider', meta: 'Wall art · Paintings' },
  { art: 'F5', alt: 'Pastel sphere, torus and cylinder balanced as a sculpture', name: 'Soft Machine', meta: 'Decor · Sculpture' },
  { art: 'F6', alt: 'Bands of cobalt, sand and orange like a dusk horizon', name: 'Tide Lines', meta: 'Wall art · Prints' },
];

export default function Collection() {
  const railRef = useRef(null);
  const fillRef = useRef(null);

  useEffect(() => {
    const rail = railRef.current;
    const fill = fillRef.current;
    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const r = max > 0 ? rail.scrollLeft / max : 1;
      fill.style.transform = `scaleX(${0.25 + r * 0.75})`;
    };
    update();
    rail.addEventListener('scroll', update, { passive: true });
    return () => {
      rail.removeEventListener('scroll', update);
      gsap.killTweensOf(rail);
    };
  }, []);

  const scrollRail = (dir) => {
    const rail = railRef.current;
    const step = (rail.querySelector('.work')?.offsetWidth ?? 200) + 16;
    const max = rail.scrollWidth - rail.clientWidth;
    const target = gsap.utils.clamp(0, max, Math.round(rail.scrollLeft / step) * step + step * dir);
    rail.style.scrollSnapType = 'none';
    gsap.to(rail, {
      scrollLeft: target,
      duration: REDUCED ? 0 : 0.7,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => rail.style.removeProperty('scroll-snap-type'),
    });
  };

  return (
    <section
      className="my-6 lg:my-14 collection grid grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] items-end gap-[clamp(28px,4vw,56px)] py-[clamp(56px,10vh,120px)] [@media(width<=820px)]:grid-cols-[minmax(0,1fr)] [@media(width<=820px)]:py-[var(--section-y)] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto"
      id="collection"
    >
      <div className="collection__copy">
        <p className="mb-[18px] font-gesso-mono text-[length:var(--fs-micro)] font-medium leading-[1] tracking-[0.16em] uppercase text-[color:var(--ink)]">
          Shop <span className="text-[color:var(--cobalt)]">featured</span>
        </p>
        <h2 className="split text-[length:var(--fs-h2)] font-medium leading-[1.04] tracking-[-0.035em] text-balance">
          A market
          <br />
          for every cart.
        </h2>
        <p className="reveal mt-[22px] max-w-[44ch] text-[length:var(--fs-body)] text-[color:var(--muted)]">Featured picks from every store, ready for your cart or wishlist.</p>
        <a className="reveal mt-[24px] inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:var(--fs-sm)] font-medium whitespace-nowrap [transition:transform_0.4s_var(--ease-out),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] bg-[var(--cobalt)] text-[color:var(--cream)]" href="#membership">
          View all
        </a>
      </div>
      <div className="min-w-0">
        {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- spec: rail is keyboard-scrollable */}
        <ul className="flex overflow-x-auto gap-[16px] pb-[4px] [scroll-snap-type:x_mandatory] [scrollbar-width:none] [&::-webkit-scrollbar]:[display:none] overscroll-x-contain [@media(width<=820px)]:mr-[calc(-1*var(--gutter))]" tabIndex={0} aria-label="Featured products" ref={railRef}>
          {WORKS.map((work) => {
            const { src, srcSet } = artSrc(work.art);
            return (
              <li className="work snap-start flex-[0_0_clamp(160px,17vw,320px)]" key={work.art}>
                <div className="aspect-[1] rounded-[12px] relative overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover">
                  <img src={src} srcSet={srcSet} sizes={SIZES} alt={work.alt} loading="lazy" decoding="async" />
                </div>
                <p className="mt-[12px] text-[length:var(--fs-body)] font-semibold">{work.name}</p>
                <p className="mt-[2px] text-[length:var(--fs-sm)] text-[color:var(--muted)]">{work.meta}</p>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-[8px] mt-[22px]">
          <button
            className="grid h-[44px] w-[44px] place-items-center rounded-[50%] [box-shadow:inset_0_0_0_1px_var(--line-strong)] transition-[background-color] duration-[0.3s] ease-[ease] hover:bg-transparent [&_svg]:h-[18px] [&_svg]:w-[18px]"
            type="button"
            data-rail="-1"
            aria-label="Previous products"
            onClick={() => scrollRail(-1)}
          >
            <svg aria-hidden="true"><use href="/home/sprite.svg#i-left" /></svg>
          </button>
          <button
            className="grid h-[44px] w-[44px] place-items-center rounded-[50%] [box-shadow:inset_0_0_0_1px_var(--line-strong)] transition-[background-color] duration-[0.3s] ease-[ease] hover:bg-transparent [&_svg]:h-[18px] [&_svg]:w-[18px]"
            type="button"
            data-rail="1"
            aria-label="Next products"
            onClick={() => scrollRail(1)}
          >
            <svg aria-hidden="true"><use href="/home/sprite.svg#i-right" /></svg>
          </button>
          <span className="flex-1 h-[2px] ml-[16px] relative overflow-hidden bg-[var(--line)]" aria-hidden="true">
            <span
              className="absolute inset-0 bg-[var(--ink)] [transform-origin:0] [transform:scaleX(0.25)]"
              ref={fillRef}
            />
          </span>
        </div>
      </div>
    </section>
  );
}
