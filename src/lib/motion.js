import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

// Read once at load, like the original (not live).
export const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const DESKTOP = '(min-width: 821px)';
export const MOBILE = '(max-width: 820px)';

// Element box relative to `root`, summing offsetLeft/Top (ignores transforms).
export function offsetRect(el, root) {
  let x = 0;
  let y = 0;
  for (let n = el; n && n !== root; n = n.offsetParent) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

export { gsap, ScrollTrigger, useGSAP };
