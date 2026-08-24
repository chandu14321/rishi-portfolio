/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { HeroTypography } from './HeroTypography';
import { HeroGraphics } from './HeroGraphics';
import { runHeroEntranceAnimation } from '../../lib/animations/heroAnimations';
import gsap from 'gsap';

export const Hero: React.FC = () => {
  // GSAP Animation Refs
  const containerRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const subtitlesRef = useRef<HTMLDivElement | null>(null);
  const leftTextRef = useRef<HTMLDivElement | null>(null);
  const rightTextRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const annotationArrowRef = useRef<SVGPathElement | null>(null);
  const annotationTextRef = useRef<HTMLDivElement | null>(null);
  const graphicsRef = useRef<HTMLDivElement | null>(null);

  // Run GSAP Entrance Animation & Parallax on mount
  useEffect(() => {
    const cleanupEntrance = runHeroEntranceAnimation({
      containerRef,
      gridRef,
      subtitlesRef,
      leftTextRef,
      rightTextRef,
      portraitRef,
      annotationArrowRef,
      annotationTextRef,
      graphicsRef,
    });

    // Subtly track cursor position to trigger parallax
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xNorm = (clientX / window.innerWidth) - 0.5;
      const yNorm = (clientY / window.innerHeight) - 0.5;

      if (gridRef.current) {
        gsap.to(gridRef.current, {
          x: xNorm * 2,
          y: yNorm * 2,
          duration: 0.8,
          ease: 'power1.out',
        });
      }
      if (leftTextRef.current && rightTextRef.current && subtitlesRef.current) {
        gsap.to([leftTextRef.current, rightTextRef.current, subtitlesRef.current], {
          x: xNorm * 4,
          y: yNorm * 4,
          duration: 0.8,
          ease: 'power1.out',
        });
      }
      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          x: xNorm * 7,
          y: yNorm * 7,
          duration: 0.8,
          ease: 'power1.out',
        });
      }
      if (graphicsRef.current) {
        gsap.to(graphicsRef.current, {
          x: xNorm * 10,
          y: yNorm * 10,
          duration: 0.8,
          ease: 'power1.out',
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      cleanupEntrance();
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <section
      id="hero-master-section"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-start overflow-x-hidden bg-transparent text-[#0B0B0B] px-4 sm:px-8 md:px-16 z-10"
    >
      {/* 1. Dummy container to anchor entrance animations for the background grid layer */}
      <div ref={gridRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* 2. Main Centered Hero Composition (h1, h2, portrait, annotation) centered to grid */}
      <main className="relative w-full z-10 mt-[16vh] sm:mt-[18vh] md:mt-[20vh] mb-auto flex flex-col items-center justify-center">
        <HeroTypography
          subtitlesRef={subtitlesRef}
          leftTextRef={leftTextRef}
          rightTextRef={rightTextRef}
          portraitRef={portraitRef}
          annotationArrowRef={annotationArrowRef}
          annotationTextRef={annotationTextRef}
          roleTitle="EDITOR / MOTION DESIGNER"
          year="2026"
          name="Rishi Charan"
        />
      </main>

      {/* 3. Bottom Symbols positioned 10% above bottom */}
      <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 z-10">
        <HeroGraphics graphicsRef={graphicsRef} />
      </div>
    </section>
  );
};
