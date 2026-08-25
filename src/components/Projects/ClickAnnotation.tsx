/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Compact animated handwritten "Click" annotation with a red curved arrow
 * arching from the middle-right side up towards the top of the iPhone 16 Pro mockup.
 */

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const ClickAnnotation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const paths = container.querySelectorAll<SVGPathElement>('.click-path');

      paths.forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 80;
        gsap.set(path, {
          strokeDasharray: len + 1,
          strokeDashoffset: len + 1,
          opacity: 0,
        });
      });

      const tl = gsap.timeline({
        delay: 0.35,
        defaults: { ease: 'power2.out' },
      });

      paths.forEach((path) => {
        const isArrow = path.classList.contains('arrow-stroke');
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: isArrow ? 0.65 : 0.4,
            ease: isArrow ? 'power2.inOut' : 'power1.out',
          },
          isArrow ? '+=0.08' : '+=0.03',
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute -top-10 -right-8 sm:-top-12 sm:-right-14 md:-top-14 md:-right-18 pointer-events-none z-30 select-none overflow-visible"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 140"
        className="w-32 sm:w-36 md:w-44 h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Compact handwritten "Click" vector paths extracted from user image */}
        <path
          className="click-path fill-[#dd0200] stroke-[#dd0200]"
          d="M 50 4 L 51 11 L 50 17 L 48 18 L 45 19 L 42 20 L 40 19 L 38 17 L 42 14 L 42 12 L 39 13 L 37 15 L 38 20 L 40 21 L 44 21 L 50 18 L 52 20 L 54 17 L 56 17 L 59 18 L 62 20 L 65 20 L 63 18 L 61 17 L 59 17 L 58 16 L 56 15 L 62 11 L 61 9 L 59 10 L 57 11 L 54 14 L 52 9 L 52 4 Z"
          strokeWidth="0.5"
          transform="translate(100, 10)"
        />
        <path
          className="click-path fill-[#dd0200] stroke-[#dd0200]"
          d="M 13 0 L 11 1 L 9 2 L 2 9 L 1 11 L 0 13 L 0 18 L 1 20 L 3 22 L 6 23 L 12 23 L 15 22 L 19 21 L 21 19 L 24 18 L 26 20 L 29 20 L 30 19 L 32 19 L 33 20 L 35 20 L 34 15 L 33 13 L 31 13 L 31 17 L 29 19 L 26 18 L 25 16 L 24 13 L 24 2 L 22 2 L 23 14 L 22 17 L 21 17 L 19 19 L 14 21 L 6 21 L 4 20 L 2 18 L 2 14 L 3 12 L 12 3 L 14 2 L 18 3 L 17 0 Z"
          strokeWidth="0.5"
          transform="translate(100, 10)"
        />

        {/* Expressive Red Curved Arrow arching from middle-right up towards top of phone */}
        <path
          className="click-path arrow-stroke stroke-[#dd0200]"
          d="M 120 40 C 90 60 50 85 5 110"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="click-path arrow-stroke stroke-[#dd0200]"
          d="M 22 98 L 3 112 L 22 120"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};