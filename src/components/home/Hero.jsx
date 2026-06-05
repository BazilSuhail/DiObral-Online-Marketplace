import { useEffect, useRef } from 'react';
import { artSrc } from '../../lib/art.js';
import { REDUCED, gsap, useGSAP } from '../../lib/motion.js';
import { FiShoppingBag, FiHeart, FiTag, FiStar, FiGift, FiTruck } from 'react-icons/fi';
import '../../styles/Hero.css';

const CARDS = [
  { x: -3, y: 20, r: -11, art: 'A2', alt: 'Ballpoint sketches of arches collaged with a marble statue head' },
  { x: -2, y: 8, r: -7, art: 'A7', alt: 'Impasto oil portrait of a bearded man in blue and ochre' },
  { x: -1, y: 2, r: -3, art: 'A3', alt: 'Pop-art screenprint of a tin can and a striped paper bag' },
  { x: 0, y: 0, r: 0, art: 'A4', alt: 'Peach and coral airbrushed sun' },
  { x: 1, y: 2, r: 3, art: 'A5', alt: 'Gouache face covering one eye, ringed in vermilion' },
  { x: 2, y: 8, r: 7, art: 'A6', alt: 'White sneaker flying over torn orange and blue paper' },
  { x: 3, y: 20, r: 11, art: 'A1', alt: 'Riso collage of a young man in a green bucket hat' },
];

// Corner and edge positions, kept away from the centre heading and fan.
const FLOATERS = [
  { Icon: FiShoppingBag, pos: 'top-[12%] left-[6%]', delay: '0s' },
  { Icon: FiHeart, pos: 'top-[9%] right-[7%]', delay: '-2s' },
  { Icon: FiTag, pos: 'top-[52%] left-[2%]', delay: '-4s' },
  { Icon: FiStar, pos: 'top-[48%] right-[3%]', delay: '-1s' },
  { Icon: FiGift, pos: 'bottom-[12%] left-[9%]', delay: '-3s' },
  { Icon: FiTruck, pos: 'bottom-[14%] right-[9%]', delay: '-5s' },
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

  // Scroll-linked fan. Writes each card's own translate and rotate, so it never fights the GSAP intro.
  useEffect(() => {
    const hero = heroRef.current;
    const fan = fanRef.current;
    if (!hero || !fan) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const figures = [...fan.querySelectorAll('.fan__card')];
    const narrow = window.matchMedia('(max-width: 820px)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const start = hero.getBoundingClientRect().top + window.scrollY;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / (window.innerHeight * 0.7)));
      figures.forEach((fig, i) => {
        const { x, y, r } = CARDS[i];
        const cw = parseFloat(getComputedStyle(fig).width); // layout width, unaffected by transforms
        const step = cw * (narrow.matches ? 0.42 : 0.72);
        fig.style.translate = `${-x * step * p}px ${(cw * 0.11 - (y * cw) / 200) * p}px`;
        fig.style.rotate = `${-r * p}deg`;
      });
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
    <section className="my-6 lg:mb-14 hero relative [html.js:not(.ready)_&]:invisible pt-14 pb-[clamp(64px,10vh,120px)] text-center min-[821px]:portrait:min-h-[100svh] min-[821px]:portrait:[padding-block:clamp(60px,4.2vw,76px)_0] min-[821px]:portrait:flex min-[821px]:portrait:flex-col min-[821px]:portrait:justify-center [@media(width<=820px)]:pb-[clamp(32px,calc(5vw_+_16px),60px)]" id="top" ref={heroRef}>
      {FLOATERS.map(({ Icon, pos, delay }) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`hero__float absolute ${pos} flex size-14 items-center justify-center rounded-full bg-white text-[#dc2626] shadow-[0_8px_24px_-12px_#17140f47] pointer-events-none max-[820px]:size-10`}
          style={{ animationDelay: delay }}
        >
          <Icon className="size-6 max-[820px]:size-4" />
        </span>
      ))}
      <h1 className="hero__title split text-[length:min(clamp(1.71rem,0.9rem_+_3.06vw,4.725rem),7.2svh)] tracking-[-0.04em] px-[clamp(16px,4vw,72px)] font-medium leading-[1.02] min-[821px]:portrait:text-[length:min(clamp(1.71rem,0.9rem_+_3.06vw,4.725rem),4.68vw)]">
        Every store,
        <br />
        one marketplace.
      </h1>
      <div className="fan" ref={fanRef}>
        <span className="fan__chip fan__chip--stores">@stores</span>
        <span className="fan__chip fan__chip--bundles">@bundles</span>
        {CARDS.map((c) => {
          const { src, srcSet } = artSrc(c.art);
          return (
            <figure key={c.art} className="fan__card">
              <div className="fan__media">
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
      <p className="hero__sub max-w-[44ch] text-[#6b7280] text-[length:clamp(1rem,0.94rem_+_0.3vw,1.25rem)] px-[clamp(16px,4vw,72px)] mx-auto mt-[clamp(18px,3vh,48px)] mb-0 min-[821px]:portrait:mt-[clamp(28px,3.5svh,56px)]">
        {"Retailers open their stores here. Shoppers find, save and buy what they love."}
      </p>
      <div className="hero__cta justify-center mt-[clamp(20px,2vw,32px)] flex flex-wrap gap-[10px]">
        <a className="inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:clamp(0.9375rem,0.88rem_+_0.25vw,1.125rem)] font-medium whitespace-nowrap [transition:transform_0.4s_cubic-bezier(0.16,1,0.3,1),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] bg-[#dc2626] text-[#fff]" href="#membership">Start shopping</a>
        <a className="inline-flex min-h-[clamp(44px,2.6vw_+_22px,54px)] items-center rounded-[999px] px-[clamp(18px,1.4vw,26px)] text-[length:clamp(0.9375rem,0.88rem_+_0.25vw,1.125rem)] font-medium whitespace-nowrap [transition:transform_0.4s_cubic-bezier(0.16,1,0.3,1),background-color_0.3s] hover:[transform:translateY(-2px)] motion-reduce:[transition:none] text-[#111827] hover:bg-[#17140f0f]" href="#journey">See how it works</a>
      </div>
    </section>
  );
}
