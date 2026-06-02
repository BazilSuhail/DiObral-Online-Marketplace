import { useRef } from 'react';
import { REDUCED, gsap, useGSAP } from '../lib/motion.js';

const SIZES = '(min-width: 821px) 45vw, 92vw';

export default function Closing() {
  const sectionRef = useRef(null);
  // Spec 4.8: close-card images settle from 1.14 to 1 while scrolling.
  useGSAP(
    () => {
      if (REDUCED) return;
      for (const card of gsap.utils.toArray('.close-card', sectionRef.current)) {
        const img = card.querySelector('img:not([hidden])');
        if (!img) continue;
        gsap.fromTo(img, { scale: 1.14 }, {
          scale: 1, ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom 60%', scrub: true },
        });
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      className="closing grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[20px] pt-[clamp(24px,6vh,64px)] pb-[clamp(64px,12vh,140px)] [@media(width<=820px)]:grid-cols-[minmax(0,1fr)] [@media(width<=820px)]:pt-[var(--section-y)] [@media(width<=820px)]:pb-[calc(var(--section-y)_*_1.5)] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto"
      ref={sectionRef}
    >
      <article className="close-card reveal relative overflow-hidden rounded-[var(--r-lg)] min-h-[clamp(400px,46vw,820px)]">
        <div className="rounded-none absolute inset-0 bg-[var(--ember)] overflow-hidden [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover">
          <img
            data-art="H1"
            data-sizes={SIZES}
            src="/photos/gesso/h1-640.webp"
            srcSet="/photos/gesso/h1-640.webp 640w, /photos/gesso/h1-1280.webp 1280w"
            sizes={SIZES}
            alt="Young man with a platinum buzz cut against orange"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="absolute max-w-[26em] bottom-[clamp(18px,2.4vw,32px)] left-[clamp(18px,2.4vw,32px)] right-[clamp(18px,2.4vw,32px)] text-[color:var(--cream)]">
          <svg aria-hidden="true" className="w-[24px] h-[24px] mb-[14px]">
            <use href="#i-compass" />
          </svg>
          <h3 className="tracking-[-0.035em] text-[length:clamp(1.75rem,1rem_+_2.4vw,3.5rem)] font-[500] leading-[1.04]">Meet your stores</h3>
          <p className="text-[length:var(--fs-body)] mt-[10px] leading-[1.5] text-[#fbfaf6db]">Shoppers and retailers follow, review and buy in one place.</p>
          <a className="mt-[20px] inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:var(--fs-sm)] font-medium whitespace-nowrap [transition:transform_0.4s_var(--ease-out),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] bg-[var(--cream)] text-[color:var(--ink)]" href="#people">See stores</a>
        </div>
      </article>
      <article className="close-card reveal relative overflow-hidden rounded-[var(--r-lg)] min-h-[clamp(400px,46vw,820px)]">
        <div className="rounded-none absolute inset-0 overflow-hidden [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover bg-[var(--card)]">
          <img
            data-art="H2"
            data-sizes={SIZES}
            src="/photos/gesso/h2-640.webp"
            srcSet="/photos/gesso/h2-640.webp 640w, /photos/gesso/h2-1280.webp 1280w"
            sizes={SIZES}
            alt="Abstract flower of marbled ribbon petals"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="absolute max-w-[26em] bottom-[clamp(18px,2.4vw,32px)] left-[clamp(18px,2.4vw,32px)] right-[clamp(18px,2.4vw,32px)]">
          <svg aria-hidden="true" className="w-[24px] h-[24px] mb-[14px]">
            <use href="#i-layers" />
          </svg>
          <h3 className="tracking-[-0.035em] text-[length:clamp(1.75rem,1rem_+_2.4vw,3.5rem)] font-[500] leading-[1.04]">The open catalog</h3>
          <p className="text-[length:var(--fs-body)] mt-[10px] leading-[1.5] text-[color:var(--muted)]">Every DiObral store stays on view, with products, bundles and reviews.</p>
          <a className="mt-[20px] inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:var(--fs-sm)] font-medium whitespace-nowrap [transition:transform_0.4s_var(--ease-out),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] bg-[var(--ink)] text-[color:var(--cream)]" href="#collection">Browse the catalog</a>
        </div>
      </article>
    </section>
  );
}
