import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { artSrc } from '../../lib/art.js';
import { REDUCED, DESKTOP, MOBILE, gsap, ScrollTrigger, useGSAP, offsetRect } from '../../lib/motion.js';

const TOOLS = [
  { tx: '14%', ty: '0%', icon: 'i-nib' },
  { tx: '0%', ty: '30%', icon: 'i-brush' },
  { tx: '22%', ty: '28%', icon: 'i-palette' },
  { tx: '44%', ty: '40%', icon: 'i-compass' },
  { tx: '62%', ty: '22%', icon: 'i-spray' },
  { tx: '6%', ty: '62%', icon: 'i-drop' },
  { tx: '28%', ty: '64%', icon: 'i-layers' },
  { tx: '52%', ty: '72%', icon: 'i-scissors' },
  { tx: '72%', ty: '58%', icon: 'i-ruler' },
];

const CARDS = [
  { id: 'B1', z: 7, studioArt: 'A1', alt: 'Fluffy white cloud creature on cobalt blue' },
  { id: 'B2', z: 3, studioArt: 'A6', alt: 'Cartoon duck in an orange trench coat' },
  { id: 'B3', z: 4, studioArt: 'A8', alt: 'Woman walking a bicycle through a green meadow' },
  { id: 'B4', z: 5, studioArt: 'A3', alt: 'Black knight and fox silhouette on lemon yellow' },
  { id: 'B5', z: 1, studioArt: 'A2', alt: 'Violet perfume bottle on a pencil sketch' },
  { id: 'B6', z: 6, studioArt: 'A5', alt: 'Two friends in denim jackets in an orange frame' },
];

const ORDER = { B5: 0, B2: 1, B3: 2, B1: 3, B6: 4, B4: 5 };
const ROTS = [-4, 6, -2, 3, -6, 5];
const CASCADE = ['B5', 'info', 'B2', 'B3', 'B4', 'B6', 'B1'];

const SIZES = '(min-width: 821px) 300px, 30vw';
const imgProps = (id) => {
  const { src, srcSet } = artSrc(id);
  return { src, srcSet };
};

export default function Journey() {
  const [tab, setTab] = useState('collector');
  // Art shown in the grid; lags `tab` so images can crossfade (spec 5.3).
  const [shown, setShown] = useState('collector');
  const tabRefs = useRef({});

  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  // Spec 4.1 (desktop pin) and 4.2 (mobile lite). contextSafe drives the tab crossfade.
  const { contextSafe } = useGSAP(
    () => {
      if (REDUCED) return;
      const root = sectionRef.current;
      const $ = (s) => gsap.utils.toArray(s, root);
      const mm = gsap.matchMedia();
      const statement = root.querySelector('.statement');
      const words = $('.statement__text .w');
      const cards = $('.jcard');

      mm.add(DESKTOP, () => {
        const html = document.documentElement;
        html.classList.add('pin-h');
        ScrollTrigger.refresh();

        const stage = root.querySelector('.journey__stage');
        const info = root.querySelector('.journey__info');
        const chip = root.querySelector('.journey__chip');
        const nav = document.querySelector('.nav');
        const copy = $('.vision__copy > :not(.vision__tools)');
        const chrome = root.querySelector('.panel__chrome');
        const bg = root.querySelector('.panel__bg');
        const tools = $('.vision__tools .tool');

        const W = () => stage.offsetWidth;
        const H = () => stage.offsetHeight;
        const cardW = () => Math.min(300, W() * 0.16, H() * 0.28);
        const topY = () => Math.max(H() * 0.26, (nav?.offsetHeight ?? 0) + 24 + (cardW() * 4) / 6);
        const smallW = () => Math.min(270, W() * 0.135);
        const slot = (k) => ({ cx: W() * 0.2 + k * W() * 0.095, cy: H() * 0.3 + k * H() * 0.075 });
        const place = (el, cx, cy, width, rotation = 0) => {
          const o = offsetRect(el, stage);
          return { x: cx - (o.x + o.w / 2), y: cy - (o.y + o.h / 2), scale: width / o.w, rotation };
        };
        const fan = (i, card, r) => {
          const k = ORDER[card.dataset.id] - 2.5;
          const c = cardW();
          const gap = Math.min(c * 0.62, (W() * 0.86 - c) / 5);
          return place(card, W() / 2 + k * gap * r, topY() + k * k * 5 * r, c, ROTS[i] * (1 - r) + k * 6 * r);
        };
        const cascadePos = (card) => {
          const p = slot(CASCADE.indexOf(card.dataset.id));
          return place(card, p.cx, p.cy, smallW());
        };
        const infoPos = () => {
          const p = slot(1);
          return place(info, p.cx, p.cy, info.offsetWidth);
        };
        const chipPos = () => {
          const p = slot(4);
          return place(chip, p.cx + smallW() * 0.2, p.cy - smallW() * 0.78, chip.offsetWidth);
        };
        const vars = (fn) => ({
          x: (i, t) => fn(i, t).x,
          y: (i, t) => fn(i, t).y,
          scale: (i, t) => fn(i, t).scale,
          rotation: (i, t) => fn(i, t).rotation,
        });

        gsap.set([...copy, chrome], { opacity: 0, y: 30 });
        gsap.set(bg, { opacity: 0 });
        gsap.set(tools, { opacity: 0, scale: 0.4, rotation: -40 });

        gsap
          .timeline({
            defaults: { ease: 'power2.inOut', duration: 1 },
            scrollTrigger: {
              trigger: root, start: 'top top', end: '+=380%', pin: true, scrub: 1,
              anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 2,
            },
          })
          .fromTo(cards, vars((i, t) => fan(i, t, 0)), { ...vars((i, t) => fan(i, t, 1)), duration: 1.2 }, 0)
          .fromTo(words, { opacity: 0.14 }, { opacity: 1, ease: 'none', duration: 0.3, stagger: { amount: 1 } }, 0)
          .addLabel('cascade', 1.75)
          .to(statement, { opacity: 0, y: -60, duration: 0.7 }, 'cascade')
          .to(cards, { ...vars((i, t) => cascadePos(t)), duration: 1.2 }, 'cascade')
          .fromTo(info, { opacity: 0, x: () => infoPos().x, y: () => infoPos().y + 40 }, { opacity: 1, x: () => infoPos().x, y: () => infoPos().y, duration: 0.6 }, 'cascade+=0.6')
          .fromTo(chip, { opacity: 0, scale: 0, x: () => chipPos().x, y: () => chipPos().y }, { opacity: 1, scale: 1, ease: 'back.out(2)', duration: 0.35 }, 'cascade+=1')
          .addLabel('grid', 'cascade+=2.3')
          .to([info, chip], { opacity: 0, duration: 0.4 }, 'grid')
          .to(cards, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.3, stagger: 0.04 }, 'grid')
          .to(copy, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 'grid+=0.55')
          .to(bg, { opacity: 1, duration: 0.7 }, 'grid+=0.5')
          .to(chrome, { opacity: 1, y: 0, duration: 0.6 }, 'grid+=0.8')
          .to(tools, { opacity: 1, scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2)', stagger: 0.05 }, 'grid+=0.7')
          .to({}, { duration: 0.6 });

        return () => html.classList.remove('pin-h');
      });

      mm.add(MOBILE, () => {
        gsap.from(words, {
          opacity: 0.14, duration: 1.2, ease: 'none', stagger: 0.03, clearProps: 'opacity',
          scrollTrigger: { trigger: statement, start: 'top 80%', once: true },
        });
        gsap.from(cards, {
          opacity: 0, y: 40, scale: 0.94, duration: 0.9, ease: 'expo.out', stagger: 0.06, clearProps: 'transform,opacity',
          scrollTrigger: { trigger: root.querySelector('.panel__grid'), start: 'top 85%', once: true },
        });
      });
    },
    { scope: sectionRef },
  );

  // shortcut: swaps all images at once after the staggered fade-out (original swapped per image), fine visually.
  function switchTab(next) {
    if (next === tab) return;
    setTab(next);
    contextSafe(() => {
      const imgs = gsap.utils.toArray('.jcard img', gridRef.current);
      const d = REDUCED ? 0 : 1;
      gsap
        .timeline()
        .to(imgs, { opacity: 0, duration: 0.2 * d, stagger: 0.04 * d })
        .add(() => flushSync(() => setShown(next)))
        .to(imgs, { opacity: 1, duration: 0.35 * d, stagger: 0.04 * d });
    })();
  }

  function selectTab(next) {
    switchTab(next);
    tabRefs.current[next]?.focus();
  }

  function onTabKeyDown(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    selectTab(tab === 'collector' ? 'studio' : 'collector');
  }

  return (
    <section className="my-6 lg:my-14 journey py-[clamp(48px,8vh,100px)] [@media(width<=820px)]:pt-[calc(var(--section-y)_+_28px)] [@media(width<=820px)]:pb-[var(--section-y)] [html.pin-h_&]:py-0" id="journey" ref={sectionRef}>
      <div className="journey__stage relative [html.pin-h_&]:h-[100svh] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto">
        <div className="statement text-center max-w-[23em] mx-auto relative text-statement [html.pin-h_&]:absolute [html.pin-h_&]:top-[57%] [html.pin-h_&]:left-0 [html.pin-h_&]:right-0">
          <span className="absolute top-[-46px] left-[12%] [@media(width<=820px)]:left-0 [html.pin-h_&]:top-[34%] [html.pin-h_&]:left-[-3%] z-20 inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--ink)]">@shopper</span>
          <span className="absolute top-[-30px] right-[10%] [@media(width<=820px)]:right-0 [html.pin-h_&]:top-[70%] [html.pin-h_&]:right-[-3%] z-20 inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--cobalt)]">@retailer</span>
          <p className="statement__text split text-balance tracking-[-0.025em] text-[1em] font-medium leading-[1.22]">
            Whether you run a store / or hunt for{' '}
            <span className="text-[color:var(--moss)]">hand-picked</span> deals, DiObral{' '}
            <span className="w inline-grid align-[-0.12em] w-[1.05em] h-[1.05em] place-items-center rounded-[50%] bg-[var(--ink)] text-[color:var(--cream)] [&_svg]:w-[62%] [&_svg]:h-[62%]">
              <svg aria-hidden="true">
                <use href="/home/sprite.svg#i-palette" />
              </svg>
            </span>{' '}
            brings you into one market of stores{' '}
            <span className="w inline-grid align-[-0.12em] w-[1.05em] h-[1.05em] place-items-center rounded-[50%] bg-[var(--ember)] text-[color:var(--cream)] [&_svg]:w-[62%] [&_svg]:h-[62%]">
              <svg aria-hidden="true">
                <use href="/home/sprite.svg#i-brush" />
              </svg>
            </span>{' '}
            & shoppers.
          </p>
          <div className="flex justify-center gap-[10px] mt-[30px] [@media(width<=820px)]:mt-[20px] [font-size:inherit] [&_svg]:w-[0.7em] [&_svg]:h-[0.7em]" aria-hidden="true">
            <svg>
              <use href="/home/sprite.svg#i-nib" />
            </svg>
            <svg>
              <use href="/home/sprite.svg#i-frame" />
            </svg>
            <svg>
              <use href="/home/sprite.svg#i-stamp" />
            </svg>
          </div>
        </div>

        <div className="vision grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-[clamp(28px,4vw,64px)] mt-[clamp(64px,10vh,120px)] [@media(width<=820px)]:mt-[calc(var(--section-y)_+_8px)] [@media(width<=820px)]:grid-cols-[minmax(0,1fr)] [html.pin-h_&]:absolute [html.pin-h_&]:inset-[var(--nav-h)_0_0] [html.pin-h_&]:m-0 [html.pin-h_&]:grid-cols-[minmax(0,1fr)_auto] min-[821px]:portrait:[html.pin-h_&]:grid-cols-[minmax(0,1fr)] min-[821px]:portrait:[html.pin-h_&]:content-center min-[821px]:portrait:[html.pin-h_&]:justify-items-center min-[821px]:portrait:[html.pin-h_&]:gap-[clamp(28px,3.5svh,56px)]">
          <div className="vision__copy min-[821px]:portrait:[html.pin-h_&]:w-[calc(var(--jw)_*_3_+_48px)] min-[821px]:portrait:[html.pin-h_&]:[--jw:min(300px,calc((100vw_-_2*var(--gutter)_-_48px)/3),calc((100svh_-_var(--nav-h)_-_560px)/2*0.75))]">
            <svg className="w-[22px] h-[22px] mb-[18px]" aria-hidden="true">
              <use href="/home/sprite.svg#i-eye" />
            </svg>
            <h2 className="text-[clamp(2rem,1.1rem_+_2.8vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-balance">
              Our vision:
              <br />
              tools for every store.
            </h2>
            <p className="mt-[22px] max-w-[44ch] text-[length:var(--fs-body)] text-[color:var(--muted)]">
              Every order counts. DiObral gives each retailer a storefront, star reviews and shoppers who follow the store.
            </p>
            <a className="mt-[14px] inline-flex items-center gap-[6px] text-[length:var(--fs-sm)] font-medium [&_svg]:h-[15px] [&_svg]:w-[15px] [&_svg]:transition-[transform] [&_svg]:duration-[0.4s] [&_svg]:ease-[var(--ease-out)] hover:[&_svg]:[transform:translate(4px)] motion-reduce:[&_svg]:transition-none" href="#stories">
              Read more{' '}
              <svg aria-hidden="true">
                <use href="/home/sprite.svg#i-arrow" />
              </svg>
            </a>
            <div className="vision__tools relative mt-[28px] h-[clamp(150px,14vw,260px)] max-w-[clamp(300px,26vw,480px)] [@media(width<=820px)]:h-[150px]" aria-hidden="true">
              {TOOLS.map((tool) => (
                <span
                  key={tool.icon}
                  className="tool absolute left-[var(--tx)] top-[var(--ty)] [&_svg]:w-[clamp(26px,2.2vw,40px)] [&_svg]:h-[clamp(26px,2.2vw,40px)]"
                  style={{ '--tx': tool.tx, '--ty': tool.ty }}
                >
                  <svg>
                    <use href={`/home/sprite.svg#${tool.icon}`} />
                  </svg>
                </span>
              ))}
            </div>
          </div>

          <div className="relative p-[12px]">
            <div className="panel__bg absolute inset-0 rounded-[var(--r-lg)] bg-transparent shadow-[0_1px_0_var(--line)]" />
            <div className="panel__chrome relative flex justify-between items-center gap-[12px] mb-[12px]">
              <div className="flex gap-[4px] p-[4px] rounded-[999px] bg-transparent" role="tablist" aria-label="Who the grid is for">
                <button
                  id="tab-collector"
                  className="text-xs2 text-[color:var(--muted)] rounded-[999px] py-[9px] px-[18px] font-medium transition-[background-color,color] duration-[0.3s] aria-selected:bg-[var(--ink)] aria-selected:text-[color:var(--cream)]"
                  type="button"
                  role="tab"
                  aria-selected={tab === 'collector'}
                  aria-controls="panel-grid"
                  tabIndex={tab === 'collector' ? 0 : -1}
                  ref={(el) => (tabRefs.current.collector = el)}
                  onClick={() => switchTab('collector')}
                  onKeyDown={onTabKeyDown}
                >
                  Customer
                </button>
                <button
                  id="tab-studio"
                  className="text-xs2 text-[color:var(--muted)] rounded-[999px] py-[9px] px-[18px] font-medium transition-[background-color,color] duration-[0.3s] aria-selected:bg-[var(--ink)] aria-selected:text-[color:var(--cream)]"
                  type="button"
                  role="tab"
                  aria-selected={tab === 'studio'}
                  aria-controls="panel-grid"
                  tabIndex={tab === 'studio' ? 0 : -1}
                  ref={(el) => (tabRefs.current.studio = el)}
                  onClick={() => switchTab('studio')}
                  onKeyDown={onTabKeyDown}
                >
                  Retailer
                </button>
              </div>
              <a className="inline-flex min-h-[36px] items-center gap-[6px] rounded-[999px] pr-[16px] pl-[12px] text-[length:var(--fs-xs)] font-medium [&_svg]:h-[14px] [&_svg]:w-[14px] bg-transparent text-[color:var(--ink)]" href="#membership">
                <svg aria-hidden="true">
                  <use href="/home/sprite.svg#i-plus" />
                </svg>
                Sign up
              </a>
            </div>
            <div
              className="panel__grid relative grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[12px] [html.pin-h_&]:[--jw:min(300px,calc((100svh_-_var(--nav-h)_-_150px)/2*0.75),calc((54vw_-_48px)/3))] [html.pin-h_&]:grid-cols-[repeat(3,var(--jw))] min-[821px]:portrait:[html.pin-h_&]:[--jw:min(300px,calc((100vw_-_2*var(--gutter)_-_48px)/3),calc((100svh_-_var(--nav-h)_-_560px)/2*0.75))]"
              id="panel-grid"
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              ref={gridRef}
            >
              {CARDS.map((card) => {
                const studio = shown === 'studio';
                return (
                  <figure
                    key={card.id}
                    className="jcard z-[var(--z)] aspect-[3/4] rounded-[12px] relative [html.pin-h_&]:shadow-[var(--shadow-card)] overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover"
                    data-id={card.id}
                    style={{ '--z': card.z }}
                  >
                    <img
                      {...imgProps(studio ? card.studioArt : card.id)}
                      data-art={card.id}
                      data-alt={card.studioArt}
                      data-sizes={SIZES}
                      sizes={SIZES}
                      alt={card.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                );
              })}
            </div>
          </div>
        </div>

        <article className="journey__info hidden [html.pin-h_&]:block [html.pin-h_&]:absolute [html.pin-h_&]:top-0 [html.pin-h_&]:left-0 [html.pin-h_&]:z-[2] [html.pin-h_&]:bg-transparent [html.pin-h_&]:w-[clamp(180px,14vw,260px)] [html.pin-h_&]:shadow-[var(--shadow-card)] [html.pin-h_&]:opacity-0 [html.pin-h_&]:rounded-[14px] [html.pin-h_&]:p-[clamp(14px,1.2vw,20px)] [&_h3]:text-body [&_h3]:mt-[4px] [&_h3]:font-semibold [&_h3]:leading-[1.2] [&_p]:text-micro [&_p]:text-[color:var(--muted)] [&_p]:mt-[26px] [&_p]:leading-[1.45]" aria-hidden="true">
          <span className="block w-[18px] h-[18px] ml-auto rounded-[50%] border-[5px] border-solid border-[color:var(--ink)]" />
          <h3>Where stores meet shoppers</h3>
          <p>Retailers list products, and shoppers save favourites to their wishlist.</p>
        </article>
        <span className="journey__chip hidden [html.pin-h_&]:inline-block [html.pin-h_&]:absolute [html.pin-h_&]:top-0 [html.pin-h_&]:left-0 [html.pin-h_&]:opacity-0 relative z-20 rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--ember)]" aria-hidden="true">@assistant</span>
      </div>
    </section>
  );
}
