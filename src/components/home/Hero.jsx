import { useEffect, useRef } from 'react';
import { artSrc } from '../../lib/art.js';
import { REDUCED, gsap, useGSAP } from '../../lib/motion.js';

const CARDS = [
  { x: -3, y: 20, r: -11, art: 'A2', alt: 'Ballpoint sketches of arches collaged with a marble statue head' },
  { x: -2, y: 8, r: -7, art: 'A7', alt: 'Impasto oil portrait of a bearded man in blue and ochre' },
  { x: -1, y: 2, r: -3, art: 'A3', alt: 'Pop-art screenprint of a tin can and a striped paper bag' },
  { x: 0, y: 0, r: 0, art: 'A4', alt: 'Peach and coral airbrushed sun' },
  { x: 1, y: 2, r: 3, art: 'A5', alt: 'Gouache face covering one eye, ringed in vermilion' },
  { x: 2, y: 8, r: 7, art: 'A6', alt: 'White sneaker flying over torn orange and blue paper' },
  { x: 3, y: 20, r: 11, art: 'A1', alt: 'Riso collage of a young man in a green bucket hat' },
];

export default function Hero() {
  const heroRef = useRef(null);
  const fanRef = useRef(null);

  // Spec 3.1: hero intro timeline, then html.ready (the html.js guard hides the hero until then).
  useGSAP(
    () => {
      const html = document.documentElement;
      if (REDUCED) {
        html.classList.add('ready');
        return;
      }
      const root = heroRef.current;
      const $ = (s) => gsap.utils.toArray(s, root);
      const fan = fanRef.current;
      const cards = $('.fan__card');
      const hero = cards.at(-1);
      const rest = cards.slice(0, -1);
      const centre = (el) => {
        const f = fan.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        return {
          x: f.left + f.width / 2 - (r.left + r.width / 2),
          y: f.top + f.height * 0.42 - (r.top + r.height / 2),
        };
      };
      const a = centre(hero);
      const title = $('.hero__title .w');
      const subCta = $('.hero__sub, .hero__cta');
      const chips = $('.fan__chip');

      gsap.set(rest, {
        x: (i, el) => centre(el).x,
        y: (i, el) => centre(el).y,
        rotation: (i) => (i - 3) * 2,
        opacity: 0,
      });
      gsap.set(hero, { x: a.x + innerWidth * 0.14, y: a.y + innerHeight * 0.6, rotation: 32, scale: 1.12 });
      gsap.set(chips, { scale: 0, opacity: 0 });
      gsap.set(subCta, { opacity: 0, y: 18 });
      gsap.set(title, { opacity: 0, yPercent: 40, filter: 'blur(8px)' });

      gsap
        .timeline({ delay: 0.2, defaults: { ease: 'expo.out' } })
        .to(title, { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1, stagger: 0.07, clearProps: 'filter,transform' }, 0)
        .to(hero, { x: a.x, y: a.y, rotation: -8, duration: 1.25, ease: 'power3.out' }, 0.15)
        .addLabel('deal', 1.3)
        .set(rest, { opacity: 1 }, 'deal')
        .to([...rest, hero], { x: 0, y: 0, rotation: 0, scale: 1, duration: 1.15, ease: 'power3.inOut', stagger: { each: 0.03, from: 'end' } }, 'deal')
        .to(subCta, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform' }, 'deal+=0.7')
        .to(chips, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2.2)', stagger: 0.14 }, 'deal+=0.95')
        .set(cards, { clearProps: 'transform' });

      html.classList.add('ready');
    },
    { scope: heroRef },
  );

  // Scroll-linked fan: writes --p on .fan from scroll position.
  useEffect(() => {
    const hero = heroRef.current;
    const fan = fanRef.current;
    if (!hero || !fan) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const start = hero.getBoundingClientRect().top + window.scrollY;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / (window.innerHeight * 0.7)));
      fan.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero [html.js:not(.ready)_&]:invisible pt-[calc(var(--nav-h)_+_clamp(28px,6vh,110px))] pb-[clamp(64px,10vh,120px)] text-center min-[821px]:portrait:min-h-[100svh] min-[821px]:portrait:[padding-block:var(--nav-h)_0] min-[821px]:portrait:flex min-[821px]:portrait:flex-col min-[821px]:portrait:justify-center [@media(width<=820px)]:pb-[var(--section-y)]" id="top" ref={heroRef}>
      <h1 className="hero__title split text-[length:min(var(--fs-h1),11.5svh)] tracking-[-0.04em] px-[var(--gutter)] font-medium leading-[1.02] min-[821px]:portrait:text-[length:min(var(--fs-h1),8.6vw)]">
        Every store,
        <br />
        one marketplace.
      </h1>
      <div className="fan [--cw:clamp(104px,min(14vw,30svh),380px)] [--step:calc(var(--cw)_*_0.72)] h-[calc(var(--cw)_*_1.22)] mt-[clamp(24px,4.5vh,64px)] relative [--p:0] min-[821px]:portrait:[--cw:min(17.5vw,30svh)] min-[821px]:portrait:mt-[clamp(40px,5svh,96px)] [@media(width<=820px)]:[--cw:25vw] [@media(width<=820px)]:[--step:calc(var(--cw)_*_0.42)]" ref={fanRef}>
        <span className="fan__chip absolute left-[calc(50%_-_var(--step)_*_3_-_var(--cw)_*_0.15)] top-[calc(var(--cw)_*_-0.08)] [@media(width<=820px)]:top-[-18px] [@media(width<=820px)]:left-[4%] z-20 inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--cobalt)]">@stores</span>
        <span className="fan__chip absolute left-[calc(50%_+_var(--step)_*_3_+_var(--cw)_*_0.05)] top-[calc(var(--cw)_*_-0.02)] [@media(width<=820px)]:top-[-10px] [@media(width<=820px)]:left-auto [@media(width<=820px)]:right-[4%] z-20 inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--moss)]">@bundles</span>
        {CARDS.map((c) => {
          const { src, srcSet } = artSrc(c.art);
          return (
          <figure
            key={c.art}
            className="fan__card w-[var(--cw)] aspect-[1] absolute left-[calc(50%_-_var(--cw)_/_2_+_var(--x)_*_var(--step))] top-[calc(var(--y)_*_var(--cw)_/_200)] z-[calc(var(--x)_+_10)] motion-safe:[translate:calc(var(--x)_*_var(--step)_*_var(--p)_*_-1)_calc((var(--cw)_*_0.11_-_var(--y)_*_var(--cw)_/_200)_*_var(--p))] motion-safe:[rotate:calc(var(--r)_*_-1deg_*_var(--p))]"
            style={{ '--x': c.x, '--y': c.y, '--r': c.r }}
          >
            <div className="w-full h-full rounded-[14px] [box-shadow:var(--shadow-card)] [transform:rotate(calc(var(--r)_*_1deg))] transition-[transform] duration-[0.6s] ease-[var(--ease-out)] motion-reduce:[transition:none] [.fan__card:hover_&]:[transform:translateY(-14px)_rotate(calc(var(--r)_*_0.4deg))] relative overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover">
              <img
                src={src}
                srcSet={srcSet}
                sizes="(min-width: 821px) 14vw, 25vw"
                alt={c.alt}
                loading="eager"
                decoding="async"
              />
            </div>
          </figure>
          );
        })}
      </div>
      <p className="hero__sub max-w-[44ch] [color:var(--muted)] text-[length:var(--fs-body)] px-[var(--gutter)] mx-auto mt-[clamp(18px,3vh,48px)] mb-0 min-[821px]:portrait:mt-[clamp(28px,3.5svh,56px)]">
        {"Retailers open their stores here. Shoppers find, save and buy what they love."}
      </p>
      <div className="hero__cta justify-center mt-[clamp(20px,2vw,32px)] flex flex-wrap gap-[10px]">
        <a className="inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:var(--fs-sm)] font-medium whitespace-nowrap [transition:transform_0.4s_var(--ease-out),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] bg-[var(--ink)] text-[color:var(--cream)]" href="#membership">Start shopping</a>
        <a className="inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:var(--fs-sm)] font-medium whitespace-nowrap [transition:transform_0.4s_var(--ease-out),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] text-[color:var(--ink)] hover:bg-[#17140f0f]" href="#journey">See how it works</a>
      </div>
    </section>
  );
}
