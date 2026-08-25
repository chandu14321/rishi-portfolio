/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Animated handwritten-style annotation arrows pointing to Before and After
 * sides of the video comparison slider.
 * Uses SVG stroke-dashoffset animation matching the Hero section arrow technique.
 */

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CompareAnnotations: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Find all stroke paths and arrow tips
      const paths = container.querySelectorAll<SVGPathElement>('.annotation-arrow-path');
      const labels = container.querySelectorAll<HTMLElement>('.annotation-label');

      // Initialize paths with stroke-dasharray
      paths.forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 60;
        gsap.set(path, {
          strokeDasharray: len + 1,
          strokeDashoffset: len + 1,
          opacity: 0,
        });
      });

      gsap.set(labels, { opacity: 0, y: 6, scale: 0.95 });

      // Animate arrows and labels in sequence
      const tl = gsap.timeline({
        delay: 0.25,
        defaults: { ease: 'power2.out' },
      });

      // Animate labels first
      tl.to(labels, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.4,
        stagger: 0.1,
      })
      // Animate arrows stroke drawing from tail to tip
      .to(
        paths,
        {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power1.inOut',
        },
        '-=0.2',
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-30 select-none overflow-visible"
      aria-hidden="true"
    >
      {/* ── AFTER Annotation (Top-Left pointing into left side of video) ── */}
      <div className="absolute top-4 -left-2 md:top-8 md:-left-10 flex flex-col items-end">
        <div className="annotation-label flex items-center space-x-1.5 px-2.5 py-1 bg-black/80 border border-[#dd0200]/40 rounded shadow-lg backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#dd0200] animate-pulse" />
          <span
            className="font-mono-code font-bold text-[#dd0200] uppercase tracking-[0.2em]"
            style={{ fontSize: '10px' }}
          >
            AFTER
          </span>
        </div>
        {/* Hand-drawn curved arrow pointing to the left half of the reel */}
        <svg
          viewBox="0 0 65 50"
          className="w-12 h-10 md:w-16 md:h-12 overflow-visible mt-1"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Curved stem from label to video */}
          <path
            className="annotation-arrow-path stroke-[#dd0200]"
            d="M 12 6 C 24 16 38 28 54 36"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arrowhead tip pointing at video */}
          <path
            className="annotation-arrow-path stroke-[#dd0200]"
            d="M 44 38 L 56 37 L 52 26"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* ── BEFORE Annotation (Top-Right pointing into right side of video) ── */}
      <div className="absolute top-4 -right-2 md:top-8 md:-right-10 flex flex-col items-start">
        <div className="annotation-label flex items-center space-x-1.5 px-2.5 py-1 bg-black/80 border border-white/30 rounded shadow-lg backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
          <span
            className="font-mono-code font-bold text-white/90 uppercase tracking-[0.2em]"
            style={{ fontSize: '10px' }}
          >
            BEFORE
          </span>
        </div>
        {/* Hand-drawn curved arrow pointing to the right half of the reel */}
        <svg
          viewBox="0 0 65 50"
          className="w-12 h-10 md:w-16 md:h-12 overflow-visible mt-1"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Curved stem from label to video */}
          <path
            className="annotation-arrow-path stroke-white/80"
            d="M 52 6 C 40 16 26 28 10 36"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arrowhead tip pointing at video */}
          <path
            className="annotation-arrow-path stroke-white/80"
            d="M 22 38 L 10 37 L 14 26"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
