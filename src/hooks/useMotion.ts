import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, stagger } from 'animejs';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Calm editorial hero choreography powered by GSAP.
 * Targets children marked with [data-hero-item] and [data-hero-media].
 */
export function useHeroMotion() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { duration: 0.72, ease: 'power3.out' },
      });

      tl.from('[data-hero-item]', {
        y: 22,
        opacity: 0,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      }).from(
        '[data-hero-media]',
        {
          scale: 1.035,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        '-=0.58'
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * Gentle scroll-triggered reveals & subtle banner depth using GSAP ScrollTrigger.
 * Elements stay visible by default if reduced motion is active.
 */
export function useScrollMotion() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Soft section fades for blocks marked [data-reveal]
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      revealEls.forEach((node) => {
        gsap.from(node, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: node,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Subtle paper-press depth glide on wide editorial photo
      const parallaxMedia = gsap.utils.toArray<HTMLElement>('[data-parallax-img]');
      parallaxMedia.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -3.5, scale: 1.06 },
          {
            yPercent: 3.5,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement ?? img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * Anime.js staggered fan-in animation for product cards.
 * Replays smoothly whenever the active filter key changes.
 */
export function useProductStagger(filterKey: string) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.product-card'));
    if (cards.length === 0) return;

    const anim = animate(cards, {
      opacity: [0, 1],
      translateY: [18, 0],
      duration: 520,
      delay: stagger(65),
      ease: 'out(3)',
    });

    return () => {
      anim.pause();
    };
  }, [filterKey]);

  return gridRef;
}

/**
 * Anime.js one-time staggered reveal for repeating grids
 * (pillars, manufacturing steps, industry cards) via IntersectionObserver.
 */
export function useAnimeStaggerOnView<T extends HTMLElement>(selector: string, stepMs = 70) {
  const containerRef = useRef<T | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return;

    const items = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (items.length === 0) return;

    // Only prep elements that are currently below the fold
    let hasTriggered = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (hasTriggered) return;
        const visible = entries.some((entry) => entry.isIntersecting);
        if (!visible) return;
        hasTriggered = true;
        observer.disconnect();

        animate(items, {
          opacity: [0, 1],
          translateY: [16, 0],
          duration: 560,
          delay: stagger(stepMs),
          ease: 'out(3)',
        });
      },
      { threshold: 0.14 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [selector, stepMs]);

  return containerRef;
}
