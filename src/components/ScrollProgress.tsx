import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../hooks/useMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Whisper-quiet solid muted sage (#A6B2A0) scroll progress hairline
 * pinned underneath the sticky header, scrubbed cleanly via GSAP ScrollTrigger.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    if (prefersReducedMotion()) {
      gsap.set(bar, { scaleX: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
      gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });
    });

    // Recalculate trigger bounds after route change settles
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [pathname]);

  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />;
}
