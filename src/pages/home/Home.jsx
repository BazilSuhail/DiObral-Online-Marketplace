import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { REDUCED, gsap, useGSAP, ScrollTrigger } from './lib/motion.js';
import Sprite from './Sprite.jsx';
import Hero from './components/Hero.jsx';
import Market from './components/Market.jsx';
import Studio from './components/Studio.jsx';
import Trust from './components/Trust.jsx';
import Journey from './components/Journey.jsx';
import People from './components/People.jsx';
import Stories from './components/Stories.jsx';
import Collection from './components/Collection.jsx';
import Gallery from './components/Gallery.jsx';
import Membership from './components/Membership.jsx';
import Band from './components/Band.jsx';
import Closing from './components/Closing.jsx';
import './styles/gesso.css';

export default function Home() {
  const mainRef = useRef(null);

  // Split-heading word reveals and generic .reveal fades inside the main ref.
  useGSAP(
    () => {
      if (REDUCED) return;
      for (const el of gsap.utils.toArray('.split:not(.hero__title):not(.statement__text)', mainRef.current)) {
        gsap.from(el.querySelectorAll('.w'), {
          opacity: 0, yPercent: 40, filter: 'blur(6px)', duration: 0.9, ease: 'expo.out', stagger: 0.05,
          clearProps: 'filter,transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      }
      for (const el of gsap.utils.toArray('.reveal', mainRef.current)) {
        gsap.from(el, {
          opacity: 0, y: 28, duration: 0.9, ease: 'expo.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      }
    },
    { scope: mainRef },
  );

  // One Lenis instance driven by the GSAP ticker, plus anchor links and the load-time refresh/hash jump.
  // Lives only while Home is mounted; everything is torn down on unmount.
  useEffect(() => {
    const html = document.documentElement;
    let lenis = null;
    let tick = null;
    if (!REDUCED) {
      lenis = new Lenis({ lerp: 0.1 });
      html.classList.add('lenis');
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const scrollTo = (target, opts) =>
      lenis ? lenis.scrollTo(target, opts) : target.scrollIntoView();

    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      const href = a?.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      scrollTo(target, { offset: href === '#top' ? 0 : -24 });
      history.replaceState(history.state, '', href);
    };

    const onLoad = () => {
      ScrollTrigger.refresh();
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) scrollTo(target, { immediate: true, offset: -24 });
    };

    document.addEventListener('click', onClick);
    if (document.readyState === 'complete') onLoad();
    else {
      ScrollTrigger.refresh();
      window.addEventListener('load', onLoad);
    }

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', onLoad);
      if (lenis) {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        html.classList.remove('lenis');
      }
    };
  }, []);

  return (
    <div className="gesso relative">
      <Sprite />
      <main id="main" ref={mainRef} className="overflow-x-clip [@media(width<=820px)]:[--section-y:clamp(32px,5vw_+_16px,60px)]">
        <Hero />
        <Market />
        <Studio />
        <Trust />
        <Journey />
        <People />
        <Stories />
        <Collection />
        <Gallery />
        <Membership />
        <Band />
        <Closing />
      </main>
    </div>
  );
}
