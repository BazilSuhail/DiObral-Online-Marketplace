import { Fragment, useEffect, useRef } from 'react';
import { pauseWhenOffscreen } from '../../lib/observe.js';
import { REDUCED, gsap, useGSAP } from '../../lib/motion.js';

const MARQUEE = [
  { label: 'Shop every store', id: 'A3' },
  { label: 'Curated bundles', id: 'A8' },
  { label: 'Secure Stripe checkout', id: 'A5' },
];

const TOKENS = [
  { l: '3%', b: 0, r: '-12deg', icon: 'i-palette' },
  { l: '11%', b: '44px', r: '20deg', icon: 'i-cube' },
  { l: '15%', b: 0, r: '8deg', icon: 'i-scissors' },
  { l: '24%', b: 0, r: '-24deg', icon: 'i-nib' },
  { l: '31%', b: '38px', r: '14deg', icon: 'i-brush' },
  { l: '36%', b: 0, r: '-6deg', icon: 'i-spray' },
  { l: '52%', b: 0, r: '30deg', icon: 'i-drop' },
  { l: '61%', b: 0, r: '-18deg', icon: 'i-compass' },
  { l: '73%', b: 0, r: '10deg', icon: 'i-ruler' },
  { l: '79%', b: '46px', r: '-28deg', icon: 'i-camera' },
  { l: '84%', b: 0, r: '4deg', icon: 'i-layers' },
  { l: '93%', b: 0, r: '-10deg', icon: 'i-stamp' },
];

function MarqueeTrack() {
  return (
    <div className="band__track flex shrink-0 items-center gap-[0.35em] pr-[0.35em] font-medium whitespace-nowrap tracking-[-0.04em] text-[clamp(2.25rem,1.1rem_+_4.6vw,6.5rem)]">
      {MARQUEE.map((item) => (
        <Fragment key={item.id}>
          <span>{item.label}</span>
          <span className="band__thumb inline-block h-[0.82em] w-[0.82em] rounded-[0.14em] [box-shadow:var(--shadow-card)] relative overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover">
            <img
              data-art={item.id}
              data-sizes="80px"
              src={`/home/photos/gesso/${item.id.toLowerCase()}-480.webp`}
              srcSet={`/home/photos/gesso/${item.id.toLowerCase()}-480.webp 480w, /home/photos/gesso/${item.id.toLowerCase()}-960.webp 960w`}
              sizes="80px"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export default function Band() {
  const panelRef = useRef(null);
  const marqueeRef = useRef(null);

  // Spec 4.7: tokens drop into the tray.
  useGSAP(
    () => {
      if (REDUCED) return;
      const panel = panelRef.current;
      gsap.from(gsap.utils.toArray('.token', panel), {
        y: () => -panel.offsetHeight - 80,
        rotation: () => gsap.utils.random(-200, 200),
        duration: () => gsap.utils.random(1.1, 1.6),
        ease: 'bounce.out',
        stagger: { each: 0.07, from: 'random' },
        clearProps: 'transform',
        scrollTrigger: { trigger: panel, start: 'top 55%', once: true },
      });
    },
    { scope: panelRef },
  );

  // Spec 5.2: pause the CSS marquee while it is off screen.
  useEffect(() => pauseWhenOffscreen(marqueeRef.current), []);

  return (
    <section className="my-6 lg:my-14 band py-[clamp(24px,6vh,64px)] [@media(width<=820px)]:py-[var(--section-y)] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto" aria-label="Shop every store, curated bundles, secure Stripe checkout">
      <div className="band__panel relative h-[clamp(320px,56vh,640px)] overflow-hidden rounded-[var(--r-lg)] bg-[var(--lilac)]" ref={panelRef}>
        <div className="band__marquee flex overflow-hidden pt-[clamp(18px,3vh,30px)]" aria-hidden="true" ref={marqueeRef}>
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
        <span className="band__ghost pointer-events-none absolute right-0 bottom-[-0.22em] left-0 text-center font-semibold leading-[1] tracking-[-0.06em] text-[#ffffff52] text-[clamp(7rem,22vw,20rem)]" aria-hidden="true">diobral</span>
        <div className="band__tray absolute inset-0" aria-hidden="true">
          {TOKENS.map((t) => (
            <span
              key={t.icon}
              className="token absolute left-[var(--l)] bottom-[calc(18px_+_var(--b))] grid h-[clamp(40px,3.4vw,64px)] w-[clamp(40px,3.4vw,64px)] place-items-center rounded-[50%] bg-transparent [box-shadow:inset_0_0_0_1.5px_var(--ink)] [@media(width<=820px)]:h-[36px] [@media(width<=820px)]:w-[36px] [&_svg]:h-[48%] [&_svg]:w-[48%] [&_svg]:[transform:rotate(var(--r))] [@media(width<=820px)]:[&_svg]:h-[18px] [@media(width<=820px)]:[&_svg]:w-[18px]"
              style={{ '--l': t.l, '--b': t.b, '--r': t.r }}
            >
              <svg aria-hidden="true">
                <use href={`/home/sprite.svg#${t.icon}`} />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
