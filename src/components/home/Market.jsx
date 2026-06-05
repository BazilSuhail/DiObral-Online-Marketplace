import { useRef } from 'react';
import { REDUCED, gsap, useGSAP } from '../../lib/motion.js';
import { artSrc } from '../../lib/art.js';

const CASCADE = [
  { art: 'A5', alt: 'Gouache face covering one eye, ringed in vermilion' },
  { art: 'A8', alt: 'Dancer in a lilac tracksuit mid-jump over neon spray paint' },
  { art: 'A2', alt: 'Ballpoint sketches of arches collaged with a marble statue head' },
  { art: 'A6', alt: 'White sneaker flying over torn orange and blue paper' },
  { art: 'A7', alt: 'Impasto oil portrait of a bearded man in blue and ochre' },
  { art: 'A3', alt: 'Pop-art screenprint of a tin can and a striped paper bag' },
];

export default function Market() {
  // Animation target: the card stack deals itself out into a cascade.
  const cascadeRef = useRef(null);
  // Spec 3.3: market cards deal out from the first card, scrubbed to scroll.
  useGSAP(
    () => {
      if (REDUCED) return;
      const root = cascadeRef.current;
      const cards = gsap.utils.toArray('.cascade__card', root);
      const first = cards[0];
      const from = {
        x: (i, el) => first.offsetLeft - el.offsetLeft,
        y: (i, el) => first.offsetTop - el.offsetTop + 30,
        rotation: (i) => (i % 2 ? 5 : -4),
        scale: 0.6, opacity: 0,
      };
      // Staggered tweens are not rendered at time 0, so cards 2-6 would sit at rest until scrolled into; set the from-state explicitly.
      gsap.set(cards, from);
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root, start: 'top 85%', end: 'top 25%', scrub: 0.6, invalidateOnRefresh: true },
        })
        .fromTo(
          cards,
          from,
          { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 1, stagger: 0.12, immediateRender: true },
        )
        .fromTo(
          gsap.utils.toArray('.cascade__chip', root),
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, stagger: 0.15, immediateRender: false },
          '-=0.3',
        );
    },
    { scope: cascadeRef },
  );

  return (
    <section className="my-6 lg:my-14 market grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] [@media(width<=820px)]:grid-cols-[minmax(0,1fr)] items-center gap-[40px] py-[clamp(64px,12vh,140px)] [@media(width<=820px)]:py-[var(--section-y)] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto" id="market">
      <div className="market__copy">
        <p className="mb-[18px] font-gesso-mono text-[length:var(--fs-micro)] font-medium leading-[1] tracking-[0.16em] uppercase text-[color:var(--ink)]">Marketplace</p>
        <h2 className="split [.market_&]:text-[length:min(var(--fs-h2),4.4vw)] [@media(width<=820px)]:[.market_&]:text-[length:var(--fs-h2)] text-[length:var(--fs-h2)] font-medium leading-[1.04] tracking-[-0.035em] min-[1024px]:[.market_&]:text-[length:min(clamp(1.9125rem,1.02rem_+_3.315vw,4.25rem),3.74vw)] text-balance">
          Browse, follow,
          <br />
          <span className="text-[color:var(--cobalt)]">& buy from every</span>
          <br />
          store in one place.
        </h2>
        <p className="reveal mt-[22px] max-w-[44ch] text-[length:var(--fs-body)] text-[color:var(--muted)]">
          A multi-vendor market where shoppers meet retailers over the products. Filter by price or category, or follow the stores you love.
        </p>
        <div className="reveal mt-[26px] flex flex-wrap gap-[10px]">
          <a className="inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:var(--fs-sm)] font-medium whitespace-nowrap [transition:transform_0.4s_var(--ease-out),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] bg-[var(--ink)] text-[color:var(--cream)]" href="#membership">Create account</a>
          <a className="inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:var(--fs-sm)] font-medium whitespace-nowrap [transition:transform_0.4s_var(--ease-out),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] text-[color:var(--ink)] hover:bg-[#17140f0f]" href="#journey">Read more</a>
        </div>
      </div>
      <div className="cascade relative h-[calc(var(--cw)_+_5_*_var(--dy)_+_40px)] [--cw:clamp(120px,14vw,290px)] min-[1024px]:[--cw:clamp(102px,11.9vw,246.5px)] [--dx:calc(var(--cw)_*_0.6)] [--dy:calc(var(--cw)_*_0.24)] [@media(width<=820px)]:[--cw:34vw] [@media(width<=820px)]:[--dx:calc(var(--cw)_*_0.42)]" ref={cascadeRef}>
        <span className="cascade__chip cascade__chip--a absolute left-[calc(var(--dx)_*_0.5)] top-[4px] z-20 inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--ember)]">@wishlist</span>
        <span className="cascade__chip cascade__chip--b absolute left-[calc(var(--dx)_*_2.7)] top-[calc(var(--dy)_*_1.8)] z-20 inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--ink)]">@reviews</span>
        {CASCADE.map((c, i) => {
          const { src, srcSet } = artSrc(c.art);
          return (
          <figure
            key={c.art}
            className="cascade__card absolute w-[var(--cw)] aspect-[1] [box-shadow:var(--shadow-card)] left-[calc(var(--n)_*_var(--dx))] top-[calc(var(--n)_*_var(--dy)_+_40px)] z-[var(--n)] rounded-[14px] overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover"
            style={{ '--n': i }}
          >
            <img
              src={src}
              srcSet={srcSet}
              sizes="(min-width: 821px) 14vw, 34vw"
              alt={c.alt}
              loading="lazy"
              decoding="async"
            />
          </figure>
          );
        })}
      </div>
    </section>
  );
}
