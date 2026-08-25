/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Handwritten-style annotations with expressive curved arrows pointing to
 * the BEFORE (top-right) and AFTER (bottom-left) sides of the video frame.
 * Uses SVG stroke-dashoffset animation matching the Hero section handwriting.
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
      const paths = container.querySelectorAll<SVGPathElement>('.handwritten-path');

      // Initialize paths with stroke-dasharray
      paths.forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 70;
        gsap.set(path, {
          strokeDasharray: len + 1,
          strokeDashoffset: len + 1,
          opacity: 0,
        });
      });

      // Animate strokes in natural handwriting cadence
      const tl = gsap.timeline({
        delay: 0.35,
        defaults: { ease: 'power1.out' },
      });

      paths.forEach((path) => {
        const isTip = path.classList.contains('arrow-tip');
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: isTip ? 0.25 : 0.45,
            ease: isTip ? 'power2.out' : 'power1.inOut',
          },
          '+=0.04',
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-30 select-none overflow-visible"
      aria-hidden="true"
    >
      {/* ── AFTER Annotation: Bottom-Left outside video, pointing up/inward ── */}
      <div className="absolute -bottom-8 -left-12 sm:-bottom-10 sm:-left-20 md:-bottom-12 md:-left-28 flex flex-col items-start">
        {/* SVG containing Handwritten "After" and deeply curved arrow pointing up-right */}
        <svg
          viewBox="0 0 220 90"
          className="w-40 sm:w-48 md:w-56 h-auto overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Handwritten "After" text strokes */}
          {/* 'A' */}
          <path className="handwritten-path stroke-[#dd0200]" d="M 12 68 L 24 38 L 36 68" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path className="handwritten-path stroke-[#dd0200]" d="M 17 56 L 31 56" strokeWidth="2.4" strokeLinecap="round" />
          {/* 'f' */}
          <path className="handwritten-path stroke-[#dd0200]" d="M 50 38 C 44 38 41 42 41 48 L 41 72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path className="handwritten-path stroke-[#dd0200]" d="M 36 49 L 48 49" strokeWidth="2.3" strokeLinecap="round" />
          {/* 't' */}
          <path className="handwritten-path stroke-[#dd0200]" d="M 57 43 L 57 66 C 57 70 61 70 65 68" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path className="handwritten-path stroke-[#dd0200]" d="M 52 50 L 62 50" strokeWidth="2.2" strokeLinecap="round" />
          {/* 'e' */}
          <path className="handwritten-path stroke-[#dd0200]" d="M 71 60 C 71 52 82 51 82 58 C 82 66 70 66 75 70" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* 'r' */}
          <path className="handwritten-path stroke-[#dd0200]" d="M 89 70 L 89 54 C 91 51 97 51 101 55" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          {/* Deeply Curved Arrow originating from "After" and arching up-right into the video */}
          <path
            className="handwritten-path stroke-[#dd0200]"
            d="M 112 56 C 145 52 175 35 195 12"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arrowhead tip pointing at video */}
          <path
            className="handwritten-path arrow-tip stroke-[#dd0200]"
            d="M 180 14 L 197 10 L 194 28"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* ── BEFORE Annotation: Right-Top outside video, pointing down/inward ── */}
      <div className="absolute -top-8 -right-12 sm:-top-10 sm:-right-20 md:-top-12 md:-right-28 flex flex-col items-end">
        {/* SVG containing Handwritten "Before" and deeply curved arrow pointing down-left */}
        <svg
          viewBox="0 0 240 90"
          className="w-44 sm:w-52 md:w-60 h-auto overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Deeply Curved Arrow originating from "Before" arching down-left into the video */}
          <path
            className="handwritten-path stroke-white"
            d="M 125 36 C 95 38 65 55 45 78"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arrowhead tip pointing at video */}
          <path
            className="handwritten-path arrow-tip stroke-white"
            d="M 60 76 L 43 80 L 46 62"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Handwritten "Before" text strokes */}
          {/* 'B' */}
          <path className="handwritten-path stroke-white" d="M 138 68 L 138 38 C 148 38 156 42 151 51 C 158 51 161 64 146 68 Z" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          {/* 'e' */}
          <path className="handwritten-path stroke-white" d="M 166 60 C 166 52 176 51 176 58 C 176 66 165 66 170 70" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* 'f' */}
          <path className="handwritten-path stroke-white" d="M 188 38 C 182 38 179 42 179 48 L 179 72" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path className="handwritten-path stroke-white" d="M 174 49 L 186 49" strokeWidth="2.3" strokeLinecap="round" />
          {/* 'o' */}
          <path className="handwritten-path stroke-white" d="M 194 59 C 194 51 206 51 206 60 C 206 69 194 69 194 59 Z" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* 'r' */}
          <path className="handwritten-path stroke-white" d="M 213 70 L 213 54 C 215 51 221 51 224 55" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* 'e' */}
          <path className="handwritten-path stroke-white" d="M 230 60 C 230 52 239 51 239 58 C 239 66 229 66 234 70" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
};

