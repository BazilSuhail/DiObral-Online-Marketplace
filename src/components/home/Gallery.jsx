import { useEffect, useRef } from 'react';
import { REDUCED, DESKTOP, MOBILE, gsap, ScrollTrigger, useGSAP, offsetRect } from '../../lib/motion.js';
import { playWhenInView } from '../../lib/observe.js';

const BOX = ['left', 'top', 'width', 'height'];

// Builds src/srcSet for a data-art id per spec section 1 (G0 uses 720/1280, G1-G12 use 480/960).
function artProps(id) {
  const key = id.toLowerCase();
  const [small, large] = id === 'G0' ? [720, 1280] : [480, 960];
  const src = `/home/photos/gesso/${key}-${small}.webp`;
  return {
    src,
    srcSet: `${src} ${small}w, /home/photos/gesso/${key}-${large}.webp ${large}w`,
  };
}

const DOCK_ICON =
  'grid place-items-center rounded-[10px] w-[clamp(34px,2.6vw,46px)] h-[clamp(34px,2.6vw,46px)] [@media(width<=820px)]:w-[28px] [@media(width<=820px)]:h-[28px]';
const DOCK_RED = 'bg-[var(--ember)] [color:var(--cream)]';
const DOCK_MARK =
  'grid place-items-center rounded-[14px] bg-[var(--cobalt)] [color:var(--cream)] w-[clamp(48px,3.6vw,64px)] h-[clamp(48px,3.6vw,64px)] [@media(width<=820px)]:w-[40px] [@media(width<=820px)]:h-[40px]';

const DOCK = [
  { icon: 'i-brush', className: DOCK_ICON },
  { icon: 'i-frame', className: `${DOCK_ICON} ${DOCK_RED}` },
  { icon: 'i-palette', className: DOCK_ICON },
  { icon: 'i-mark', className: DOCK_MARK },
  { icon: 'i-camera', className: DOCK_ICON },
  { icon: 'i-layers', className: `${DOCK_ICON} ${DOCK_RED}` },
  { icon: 'i-stamp', className: DOCK_ICON },
];

const TILES_LEFT = [
  { c: 1, r: 1, art: 'G1', alt: 'Portrait painted with pink and cobalt strokes' },
  { c: 2, r: 1, art: 'G2', alt: 'Portrait masked in orange and teal blocks' },
  { c: 4, r: 1, art: 'G3', alt: 'Portrait with violet and gold paint across the eyes' },
  { c: 5, r: 1, art: 'G4', alt: 'Face painted in a thermal rainbow' },
  { c: 1, r: 2, art: 'G5', alt: 'Portrait wreathed in painted leaves' },
  { c: 2, r: 2, art: 'G6', alt: 'Portrait with one cobalt stripe over the eyes' },
];

const TILES_RIGHT = [
  { c: 4, r: 2, art: 'G7', alt: 'Portrait wrapped in painted ribbons' },
  { c: 5, r: 2, art: 'G8', alt: 'Portrait with pop-art dots' },
  { c: 1, r: 3, art: 'G9', alt: 'Portrait smeared with lime and magenta' },
  { c: 2, r: 3, art: 'G10', alt: 'Portrait with a half coral mask' },
  { c: 4, r: 3, art: 'G11', alt: 'Face hidden behind painted petals' },
  { c: 5, r: 3, art: 'G12', alt: 'Portrait with ink circuit lines' },
];

const TILE_SIZES = '(min-width: 821px) 240px, 30vw';

function Tile({ c, r, art, alt }) {
  return (
    <figure
      className="wall__tile [grid-column:var(--c)] [grid-row:var(--r)] aspect-[3/4] rounded-[14px] [html.pin-h_&]:aspect-auto [@media(width<=820px)]:[grid-area:auto] min-[821px]:portrait:[html.pin-h_&]:[grid-area:auto] relative overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover"
      style={{ '--c': c, '--r': r }}
    >
      <img
        data-art={art}
        data-sizes={TILE_SIZES}
        alt={alt}
        loading="lazy"
        decoding="async"
        {...artProps(art)}
      />
    </figure>
  );
}

export default function Gallery() {
  const featureRef = useRef(null);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  // Spec 4.5 (desktop pin) and 4.5b (mobile lite).
  useGSAP(
    () => {
      if (REDUCED) return;
      const root = sectionRef.current;
      const $ = (s) => gsap.utils.toArray(s, root);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP, () => {
        const html = document.documentElement;
        html.classList.add('pin-h');
        ScrollTrigger.refresh();

        const wall = root.querySelector('.wall');
        const slot = root.querySelector('.wall__slot');
        const feature = root.querySelector('.feature');
        const media = root.querySelector('.feature__media');
        const labels = $('.feature__like, .feature__chip, .feature__name');
        let o = { x: 0, y: 0, w: 0, h: 0 };
        let s = { x: 0, y: 0, w: 0, h: 0 };

        const measure = () => {
          const W = wall.offsetWidth;
          const H = wall.offsetHeight;
          const s0 = offsetRect(slot, wall);
          const w = Math.min(s0.w * 1.5, s0.h * 0.66);
          const h = Math.min(s0.h, w * 1.42);
          o = { x: s0.x + (s0.w - w) / 2, y: s0.y + (s0.h - h) / 2, w, h };
          s = { x: W * 0.03, y: H * 0.42, w: W * 0.94, h: H * 0.58 };
          Object.assign(media.style, { left: `${o.x}px`, top: `${o.y}px`, width: `${o.w}px`, height: `${o.h}px` });
        };
        const inset = (b, r) =>
          `inset(${b.y}px ${wall.offsetWidth - b.x - b.w}px ${wall.offsetHeight - b.y - b.h}px ${b.x}px round ${r}px)`;
        const u = () => Math.max(s.w / o.w, s.h / o.h);

        measure();
        ScrollTrigger.addEventListener('refreshInit', measure);
        gsap.set(labels, { opacity: 0, scale: 0.6 });

        gsap
          .timeline({
            defaults: { ease: 'power2.inOut', duration: 1 },
            scrollTrigger: {
              trigger: root, start: 'top top', end: '+=240%', pin: true, scrub: 1,
              anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 1,
            },
          })
          .fromTo(feature, { clipPath: () => inset(s, 28) }, { clipPath: () => inset(o, 18), duration: 1.3 }, 0)
          .fromTo(media, {
            x: () => s.x + s.w / 2 - (o.x + o.w / 2),
            y: () => s.y - o.y - o.h / 2 + 0.42 * o.h * u(),
            scale: u,
          }, { x: 0, y: 0, scale: 1, duration: 1.3 }, 0)
          .to(root.querySelector('.dock'), { opacity: 0, y: -30, duration: 0.5 }, 0.15)
          .fromTo($('.wall__tile'), { opacity: 0, scale: 0.82 }, { opacity: 1, scale: 1, duration: 0.7, stagger: { amount: 0.5, from: 'center' } }, 0.75)
          .to(labels, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', stagger: 0.1 }, 1.45)
          .to({}, { duration: 0.5 });

        return () => {
          ScrollTrigger.removeEventListener('refreshInit', measure);
          for (const p of BOX) media.style.removeProperty(p);
          html.classList.remove('pin-h');
        };
      });

      mm.add(MOBILE, () => {
        gsap.from($('.wall__tile, .feature__media'), {
          opacity: 0, y: 40, duration: 0.9, ease: 'expo.out', stagger: 0.05, clearProps: 'transform,opacity',
          scrollTrigger: { trigger: root.querySelector('.wall__grid'), start: 'top 85%', once: true },
        });
      });
    },
    { scope: sectionRef },
  );

  // Passing !REDUCED keeps the old useInViewVideo default: no autoplay under reduced motion.
  useEffect(() => playWhenInView(videoRef.current, !REDUCED), []);

  return (
    <section
      className="my-6 lg:my-14 gallery py-[clamp(48px,8vh,100px)] [@media(width<=820px)]:py-[var(--section-y)] [html.pin-h_&]:py-0"
      id="gallery"
      ref={sectionRef}
    >
      <div className="wall relative [html.pin-h_&]:h-[100svh] [html.pin-h_&]:pt-[var(--nav-h)] [html.pin-h_&]:place-items-center [html.pin-h_&]:grid w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto">
        <div
          className="dock mx-auto mt-0 mb-[48px] flex w-fit items-center justify-center gap-[10px] rounded-[18px] bg-transparent [box-shadow:var(--shadow-card)] py-[8px] px-[12px] [@media(width<=820px)]:mb-[24px] [@media(width<=820px)]:gap-[4px] [@media(width<=820px)]:py-[6px] [@media(width<=820px)]:px-[8px] [html.pin-h_&]:absolute [html.pin-h_&]:top-[calc(var(--nav-h)_+_3vh)] [html.pin-h_&]:right-0 [html.pin-h_&]:left-0 [html.pin-h_&]:z-[1] [html.pin-h_&]:mx-auto [html.pin-h_&]:my-0"
          aria-hidden="true"
        >
          {DOCK.map(({ icon, className }) => (
            <span key={icon} className={className}>
              <svg aria-hidden="true" className="w-[55%] h-[55%]">
                <use href={`/home/sprite.svg#${icon}`} />
              </svg>
            </span>
          ))}
        </div>
        <div className="wall__grid grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[12px] [@media(width<=820px)]:grid-cols-[repeat(3,minmax(0,1fr))] [html.pin-h_&]:[--th:calc((100svh_-_var(--nav-h)_-_72px)/3)] [html.pin-h_&]:[--tw:calc(var(--th)_*_0.75)] [html.pin-h_&]:grid-cols-[repeat(5,var(--tw))] [html.pin-h_&]:grid-rows-[repeat(3,var(--th))] [html.pin-h_&]:gap-[12px] min-[821px]:portrait:[html.pin-h_&]:[--th:min(calc((100svh_-_var(--nav-h)_-_120px)/5),calc((100vw_-_2_*_var(--gutter)_-_24px)/3/0.75))] min-[821px]:portrait:[html.pin-h_&]:grid-cols-[repeat(3,var(--tw))] min-[821px]:portrait:[html.pin-h_&]:grid-rows-[repeat(5,var(--th))]">
          {TILES_LEFT.map((tile) => (
            <Tile key={tile.art} {...tile} />
          ))}
          <div className="wall__slot relative [grid-area:1/3/4] [html.pin-h_&]:static [@media(width<=820px)]:order-[-1] [@media(width<=820px)]:aspect-[3/4] [@media(width<=820px)]:max-h-[80svh] [@media(width<=820px)]:[grid-area:auto/1/auto/-1] min-[821px]:portrait:[html.pin-h_&]:[grid-area:2/2/5]">
            <div
              className="feature h-full [html.pin-h_&]:absolute [html.pin-h_&]:top-0 [html.pin-h_&]:left-0 [html.pin-h_&]:z-[2] [html.pin-h_&]:h-full [html.pin-h_&]:w-full [html.pin-h_&]:pointer-events-none"
              ref={featureRef}
            >
              <div className="feature__media h-full rounded-[var(--r-md)] bg-[var(--moss)] [&>img]:absolute [&>img]:inset-0 [&>video]:absolute [&>video]:inset-0 [html.pin-h_&]:absolute [html.pin-h_&]:h-auto [html.pin-h_&]:pointer-events-auto relative overflow-hidden [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover">
                <img
                  data-art="G0"
                  data-sizes="(min-width: 821px) 1280px, 92vw"
                  alt="A featured model in a green silk dress"
                  loading="lazy"
                  decoding="async"
                  {...artProps('G0')}
                />
                <video
                  ref={videoRef}
                  className="feature__video [&[hidden]]:hidden"
                  data-video="V2"
                  data-fallback="G0"
                  poster="/home/photos/gesso/feature-poster.webp"
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                >
                  <source
                    src="/home/video/gesso/feature-lg.mp4"
                    type="video/mp4"
                    media="(min-width: 821px)"
                  />
                  <source src="/home/video/gesso/feature-sm.mp4" type="video/mp4" />
                </video>
                <span className="feature__like z-[2] absolute top-[12px] right-[12px] min-h-[30px] p-[0_12px_0_10px] inline-flex items-center gap-[6px] rounded-[999px] text-[length:var(--fs-xs)] font-medium [&_svg]:h-[14px] [&_svg]:w-[14px] bg-transparent text-[color:var(--ink)]">
                  <svg aria-hidden="true" className="w-[12px] h-[12px] [color:var(--ember)]">
                    <use href="/home/sprite.svg#i-heart" />
                  </svg>
                  Save
                </span>
                <span className="feature__chip z-[2] absolute top-[30%] left-[14px] inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--ember)]">@store</span>
                <span className="feature__name z-[2] absolute bottom-[12px] left-[12px] flex items-center gap-[8px] rounded-[999px] bg-transparent p-[5px_12px_5px_5px] text-[length:var(--fs-xs)] font-[600] leading-[1.15] [&_small]:block [&_small]:font-[400] [&_small]:[color:var(--muted)]">
                  <span className="rounded-[50%] w-[32px] h-[32px] relative overflow-hidden bg-[var(--line)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover">
                    <img
                      data-art="G0"
                      data-sizes="40px"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      {...artProps('G0')}
                    />
                  </span>
                  <span>
                    Featured store<small>on DiObral</small>
                  </span>
                </span>
              </div>
            </div>
          </div>
          {TILES_RIGHT.map((tile) => (
            <Tile key={tile.art} {...tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
