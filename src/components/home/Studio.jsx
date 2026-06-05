import { useEffect, useRef, useState } from 'react';
import { REDUCED, gsap, useGSAP } from '../../lib/motion.js';
import { playWhenInView } from '../../lib/observe.js';

export default function Studio() {
  const videoRef = useRef(null);
  // Start paused under reduced motion (no autoplay); otherwise playing once in view.
  const [playing, setPlaying] = useState(!REDUCED);
  const screenRef = useRef(null);
  useEffect(() => playWhenInView(videoRef.current, playing), [playing]);
  // Spec 3.4: screen scales up, video drifts.
  useGSAP(
    () => {
      if (REDUCED) return;
      const screen = screenRef.current;
      gsap.fromTo(screen, { scale: 0.88 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: screen, start: 'top bottom', end: 'top 30%', scrub: true },
      });
      gsap.fromTo(screen.querySelector('.studio__video'), { yPercent: -4 }, {
        yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: screen, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    },
    { scope: screenRef },
  );

  return (
    <section className="my-6 lg:my-14 studio py-[clamp(48px,8vh,100px)] [@media(width<=820px)]:py-[var(--section-y)] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto" id="studio">
      <div className="flex items-end justify-between gap-[24px]">
        <div>
          <p className="mb-[18px] font-gesso-mono text-[length:var(--fs-micro)] font-medium leading-[1] tracking-[0.16em] uppercase text-[color:var(--ink)]">Inside DiObral · Store spotlight</p>
          <h2 className="split text-[length:var(--fs-h2)] font-medium leading-[1.04] tracking-[-0.035em] text-balance">
            Step inside
            <br />
            the stores.
          </h2>
        </div>
        <span className="mb-[18px] relative z-20 inline-block rounded-[999px] bg-[var(--c)] px-[12px] py-[7px] text-[length:var(--fs-xs)] leading-[1] font-medium whitespace-nowrap text-[color:var(--cream)] after:absolute after:bottom-[-6px] after:left-[12px] after:border-[6px] after:border-[#0000] after:border-t-[color:var(--c)] after:border-b-0 after:content-[''] [--c:var(--ink)]">@storefront</span>
      </div>
      <div
        className="studio__screen mt-[34px] aspect-[2.4] rounded-[var(--r-lg)] bg-[#dc2626] [@media(width<=820px)]:mt-[24px] [@media(width<=820px)]:aspect-[4/5] relative overflow-hidden [&>img]:h-full [&>img]:w-full [&>img]:object-cover"
        ref={screenRef}
      >
        <video
          ref={videoRef}
          className="studio__video absolute top-[-6%] left-0 h-[112%] w-full object-cover [object-position:50%_45%] [@media(width<=820px)]:[object-position:68%_50%]"
          data-video="V1"
          poster="/home/photos/gesso/banner-poster.webp"
          muted
          loop
          playsInline
          preload="none"
          aria-label="Portrait of a shopper in tinted sunglasses against a blue backdrop"
        >
          <source src="/home/video/gesso/banner-lg.mp4" type="video/mp4" media="(min-width: 901px)" />
          <source src="/home/video/gesso/banner-sm.mp4" type="video/mp4" />
        </video>
        <button
          className="absolute bottom-[18px] left-[18px] z-[2] [&_svg]:h-[12px] [&_svg]:w-[12px] inline-flex min-h-[36px] items-center gap-[6px] rounded-[999px] bg-[var(--ink)] pr-[16px] pl-[12px] text-[length:var(--fs-xs)] font-medium text-[color:var(--cream)]"
          type="button"
          aria-pressed={!playing}
          onClick={() => setPlaying((p) => !p)}
        >
          <svg aria-hidden="true"><use href={`/home/sprite.svg#${playing ? 'i-pause' : 'i-play'}`} /></svg>
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>
      </div>
    </section>
  );
}
