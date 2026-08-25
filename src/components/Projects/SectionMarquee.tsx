/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Infinite horizontal marquee band.
 *
 * Themes:
 * - 'black': black crumpled paper texture + inverted grid + white typography
 * - 'white': white crumpled paper texture + standard grid + ink typography
 *
 * Glyphs:
 * - 8-Pointed Starburst, 4-Pointed Star Diamond, and 4-Lobed Clover matching HeroGraphics
 * - Sized 20% larger for bold graphic impact
 *
 * Seamless loop:
 * - 10 items per copy ensure infinite overflow across any monitor resolution
 * - GSAP fromTo guarantees no stutter or reload seam
 *
 * Respects prefers-reduced-motion.
 */

import React, { useEffect, useRef } from 'react';
import { initMarquee } from '../../lib/animations/projectsAnimations';

// ─── Separator Glyphs ────────────────────────────────────────────────────────

const GlyphStar: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <svg
    viewBox="0 0 40 40"
    className="w-[22px] h-[22px] md:w-[26px] md:h-[26px] flex-shrink-0"
    style={{ fill: isDark ? 'rgba(255,255,255,0.95)' : '#0B0B0B' }}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20 1 C20 9 22 13 25 15 C29 12 33 10 39 20 C33 22 29 20 25 25 C22 27 20 31 20 39 C20 31 18 27 15 25 C11 20 7 22 1 20 C7 10 11 12 15 15 C18 13 20 9 20 1 Z" />
  </svg>
);

const GlyphDiamond: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <svg
    viewBox="0 0 40 40"
    className="w-[18px] h-[18px] md:w-[22px] md:h-[22px] flex-shrink-0"
    style={{ fill: isDark ? 'rgba(255,255,255,0.9)' : '#0B0B0B' }}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20 2 C20 12 28 20 38 20 C28 20 20 28 20 38 C20 28 12 20 2 20 C12 20 20 12 20 2 Z" />
  </svg>
);

const GlyphClover: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <svg
    viewBox="0 0 40 40"
    className="w-[21px] h-[21px] md:w-[25px] md:h-[25px] flex-shrink-0"
    style={{ fill: isDark ? 'rgba(255,255,255,0.95)' : '#0B0B0B' }}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="20" cy="10" r="7.5" />
    <circle cx="20" cy="30" r="7.5" />
    <circle cx="10" cy="20" r="7.5" />
    <circle cx="30" cy="20" r="7.5" />
    <rect x="13.5" y="13.5" width="13" height="13" />
  </svg>
);

// ─── Marquee item ─────────────────────────────────────────────────────────────

interface MarqueeItemProps {
  text: string;
  theme: 'black' | 'white';
}

const MarqueeItem: React.FC<MarqueeItemProps> = ({ text, theme }) => {
  const isDark = theme === 'black';

  return (
    <span className="flex items-center gap-6 md:gap-8 flex-shrink-0 px-6 md:px-8">
      <span
        className={[
          'font-display font-black uppercase leading-none',
          isDark ? 'text-white' : 'text-[#0B0B0B]',
        ].join(' ')}
        style={{
          fontSize: 'clamp(24px, 3vw, 42px)',
          letterSpacing: '-0.05em',
          fontStretch: '125%',
        }}
      >
        {text}
      </span>
      {/* Visual cluster: Starburst + Diamond + Clover */}
      <span className={['flex items-center gap-2.5 md:gap-3 flex-shrink-0', isDark ? 'opacity-95' : 'opacity-90'].join(' ')}>
        <GlyphStar isDark={isDark} />
        <GlyphDiamond isDark={isDark} />
        <GlyphClover isDark={isDark} />
      </span>
    </span>
  );
};

// ─── Component ───────────────────────────────────────────────────────────────

export interface SectionMarqueeProps {
  text: string;
  direction?: 'ltr' | 'rtl';
  /** Duration in seconds for one full loop pass — lower = faster */
  speed?: number;
  /** Visual background theme: 'black' for dark sections or 'white' for light sections */
  theme?: 'black' | 'white';
}

const ITEMS_PER_COPY = 10;

export const SectionMarquee: React.FC<SectionMarqueeProps> = ({
  text,
  direction = 'ltr',
  speed = 10,
  theme = 'white',
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const isDark = theme === 'black';

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    tweenRef.current = initMarquee(track, direction, speed);
    return () => {
      tweenRef.current?.kill();
    };
  }, [direction, speed]);

  const copyContent = (
    <>
      {Array.from({ length: ITEMS_PER_COPY }, (_, i) => (
        <MarqueeItem key={i} text={text} theme={theme} />
      ))}
    </>
  );

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Texture background */}
      <img
        src={
          isDark
            ? '/textures/black paper.png'
            : '/textures/marjan-blan-_kUxT8WkoeY-unsplash (2).jpg'
        }
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
      />

      {/* 2. Grid overlay */}
      <div
        className={[
          'absolute inset-0 pointer-events-none',
          isDark
            ? 'bg-graph-grid-invert mix-blend-screen'
            : 'bg-graph-grid mix-blend-multiply',
        ].join(' ')}
      />

      {/* 3. Marquee track */}
      <div
        ref={trackRef}
        className="relative flex items-center flex-nowrap w-max will-change-transform py-[14px] md:py-[18px]"
        style={{ whiteSpace: 'nowrap' }}
      >
        <div className="flex items-center flex-shrink-0">{copyContent}</div>
        <div className="flex items-center flex-shrink-0" aria-hidden="true">
          {copyContent}
        </div>
      </div>
    </div>
  );
};
