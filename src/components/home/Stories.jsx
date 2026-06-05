import { useRef } from 'react';
import { DESKTOP, REDUCED, gsap, useGSAP } from '../../lib/motion.js';
import { artSrc } from '../../lib/art.js';

const IMG_SIZES = '(min-width: 821px) 40vw, 92vw';

const COL_A = [
  {
    art: 'E1',
    alt: 'Three art zines fanned on a table',
    clear: true,
    chip: '@bundles',
    title: 'Browse, bundle, buy',
    text: 'Pick curated bundles at discounted prices, or build your own cart.',
    href: '#membership',
    link: 'How it works',
  },
  {
    art: 'E3',
    alt: 'Person with mint hair laughing among doodled clouds and planets',
    clear: false,
    title: 'Track every order to your door',
    text: 'Pay securely with Stripe, then follow each order from pending to delivered.',
    href: '#membership',
    link: 'Join us now',
  },
];

const COL_B = [
  {
    art: 'E2',
    alt: 'Glossy candy-striped eye streaking across cobalt blue',
    clear: false,
    title: 'Where shopping meets AI',
    text: 'Ask the AI assistant by voice or text to find products and fill your cart.',
    href: '#collection',
    link: 'Read more',
  },
];

function StoryCard({ story }) {
  const { src, srcSet } = artSrc(story.art);
  return (
    <article className="relative bg-transparent rounded-[var(--r-lg)] pt-[clamp(14px,1.3vw,22px)] px-[clamp(14px,1.3vw,22px)] pb-[clamp(20px,1.8vw,30px)] reveal">
      <div className={story.clear ? 'aspect-[4/3] rounded-[14px] relative overflow-hidden [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover bg-transparent' : 'aspect-[4/3] rounded-[14px] relative overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover'}>
        <img src={src} srcSet={srcSet} sizes={IMG_SIZES} alt={story.alt} loading="lazy" decoding="async" />
      </div>
      {story.chip && <span className="absolute top-[26px] right-[24px] z-20 inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--cobalt)]">{story.chip}</span>}
      <h3 className="text-[length:var(--fs-h3)] tracking-[-0.02em] mt-[18px] px-[6px] font-[600]">{story.title}</h3>
      <p className="text-[color:var(--muted)] text-[length:var(--fs-body)] max-w-[40ch] mt-[8px] px-[6px]">{story.text}</p>
      <a className="px-[6px] mt-[14px] inline-flex items-center gap-[6px] text-[length:var(--fs-sm)] font-medium [&_svg]:h-[15px] [&_svg]:w-[15px] [&_svg]:transition-[transform] [&_svg]:duration-[0.4s] [&_svg]:ease-[var(--ease-out)] hover:[&_svg]:[transform:translate(4px)] motion-reduce:[&_svg]:transition-none" href={story.href}>
        {story.link} <svg aria-hidden="true"><use href="/home/sprite.svg#i-arrow" /></svg>
      </a>
    </article>
  );
}

export default function Stories() {
  const bentoRef = useRef(null);
  // Spec 4.4: desktop-only column parallax.
  useGSAP(
    () => {
      if (REDUCED) return;
      const root = bentoRef.current;
      gsap.matchMedia().add(DESKTOP, () => {
        const st = () => ({ trigger: root, start: 'top bottom', end: 'bottom top', scrub: true });
        gsap.fromTo(root.querySelector('.bento__col--a'), { y: 40 }, { y: -40, ease: 'none', scrollTrigger: st() });
        gsap.fromTo(root.querySelector('.bento__col--b'), { y: -10 }, { y: 70, ease: 'none', scrollTrigger: st() });
      });
    },
    { scope: bentoRef },
  );

  return (
    <section className="my-6 lg:my-14 stories py-[clamp(64px,12vh,140px)] [@media(width<=820px)]:py-[var(--section-y)] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto" id="stories">
      <p className="mb-[18px] font-gesso-mono text-[length:var(--fs-micro)] font-medium leading-[1] tracking-[0.16em] uppercase text-[color:var(--ink)] text-center">
        Built for every <span className="text-[color:var(--cobalt)]">order</span>
      </p>
      <h2 className="split text-[length:var(--fs-h2)] font-medium leading-[1.04] tracking-[-0.035em] text-balance text-center">
        Every cart
        <br />
        carries a story.
      </h2>
      <div className="grid mt-[clamp(40px,7vh,80px)] [@media(width<=820px)]:mt-[28px] grid-cols-[repeat(2,minmax(0,1fr))] [@media(width<=820px)]:grid-cols-[minmax(0,1fr)] gap-[clamp(16px,1.6vw,28px)] max-w-[1320px] mx-auto" ref={bentoRef}>
        <div className="bento__col--a flex flex-col gap-[clamp(16px,1.6vw,28px)]">
          {COL_A.map((story) => (
            <StoryCard story={story} key={story.art} />
          ))}
        </div>
        <div className="bento__col--b flex flex-col gap-[clamp(16px,1.6vw,28px)] pt-[clamp(40px,10vh,120px)] [@media(width<=820px)]:pt-0">
          {COL_B.map((story) => (
            <StoryCard story={story} key={story.art} />
          ))}
          <article className="relative grid place-items-center min-h-[clamp(320px,42vh,560px)] p-[28px] bg-transparent rounded-[var(--r-lg)] reveal">
            <button className="absolute top-[18px] right-[18px] bg-[var(--ink)] text-[color:var(--cream)] hover:bg-[var(--ink)] grid h-[40px] w-[40px] place-items-center rounded-[50%] transition-[background-color] duration-[0.3s] ease-[ease] [&_svg]:h-[20px] [&_svg]:w-[20px]" type="button" aria-label="Edit store">
              <svg aria-hidden="true"><use href="/home/sprite.svg#i-brush" /></svg>
            </button>
            <div className="aspect-[9/15] bg-[var(--ink)] w-[min(clamp(200px,16vw,280px),70%)] text-[color:var(--cream)] text-center rounded-[30px] flex flex-col justify-end py-[22px] px-[18px]">
              <p className="font-[500] text-[length:var(--fs-micro)] leading-[1] font-[family-name:var(--font-gesso-mono)] tracking-[0.16em] uppercase opacity-[0.6]">Store page</p>
              <p className="text-[length:var(--fs-h3)] mt-[10px] font-[600]">Your own storefront</p>
              <p className="text-[length:var(--fs-micro)] opacity-[0.6] mt-[4px]">Products · Bundles · Reviews</p>
              <span className="block bg-transparent opacity-[0.4] rounded-[4px] w-[40%] h-[4px] mt-[22px] mx-auto mb-0" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
