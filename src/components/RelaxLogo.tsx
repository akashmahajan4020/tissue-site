import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { prefersReducedMotion } from '../hooks/useMotion';

interface RelaxLogoProps {
  /** Use 'light' on dark charcoal surfaces such as the footer */
  variant?: 'dark' | 'light';
  /** Optional tagline under wordmark */
  showTagline?: boolean;
  /** Play subtle Anime.js paper-fold settle on initial mount */
  animated?: boolean;
}

/**
 * Original Relax brand mark:
 * Two softly overlapping folded tissue leaves in solid monochrome geometry,
 * paired with the clean Manrope wordmark.
 */
export function RelaxLogo({
  variant = 'dark',
  showTagline = false,
  animated = false,
}: RelaxLogoProps) {
  const leafTopRef = useRef<SVGPathElement>(null);
  const leafBottomRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!animated || prefersReducedMotion()) return;
    if (!leafTopRef.current || !leafBottomRef.current) return;

    const a1 = animate(leafTopRef.current, {
      opacity: [0.4, 1],
      translateY: [-3, 0],
      translateX: [-2, 0],
      duration: 650,
      ease: 'out(3)',
    });
    const a2 = animate(leafBottomRef.current, {
      opacity: [0.35, 1],
      translateY: [3, 0],
      translateX: [2, 0],
      duration: 650,
      delay: 110,
      ease: 'out(3)',
    });

    return () => {
      a1.pause();
      a2.pause();
    };
  }, [animated]);

  const primary = variant === 'dark' ? '#292B28' : '#F7F5F0';
  const secondary = '#A6B2A0';
  const subColor = variant === 'dark' ? '#5D5E53' : '#C6C3B9';

  return (
    <span className="relax-logo" style={{ color: primary }}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="relax-logo-mark"
      >
        <rect width="64" height="64" rx="14" fill={variant === 'dark' ? '#292B28' : '#3B3E39'} />
        <path
          ref={leafTopRef}
          d="M16 37C16 26.5 23.5 20 35 20H47C47 30.5 39.5 37 28 37H16Z"
          fill="#F7F5F0"
        />
        <path
          ref={leafBottomRef}
          d="M21 44C21 35.5 27.5 30 37 30H48C48 38.5 41.5 44 32 44H21Z"
          fill={secondary}
        />
      </svg>
      <span className="relax-logo-text">
        <span className="relax-logo-wordmark">Relax</span>
        {showTagline && (
          <span className="relax-logo-tagline" style={{ color: subColor }}>
            Tissue Paper Solutions
          </span>
        )}
      </span>
    </span>
  );
}
