import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* Mobile browsers fire a resize when the URL bar slides away; refreshing every
   trigger on that resize is what makes the pinned scenes stutter mid-scroll. */
ScrollTrigger.config({ ignoreMobileResize: true });

/** Lenis smooth scrolling, on the same clock as ScrollTrigger. */
export function SmoothScroll() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('nosmooth') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ duration: 0.9, smoothWheel: true, wheelMultiplier: 1 });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    /* One clock for both. Lenis used to run its own animation loop while
       ScrollTrigger read the scroll position on another, so every pinned and
       scrubbed scene lagged a frame behind the paint: that is the judder. */
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
    };
  }, []);
  return null;
}
