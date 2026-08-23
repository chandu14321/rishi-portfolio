/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { HeroGrid } from './HeroGrid';
import { HeroTypography } from './HeroTypography';
import { HeroGraphics } from './HeroGraphics';
import { ImageTrail } from '../ui/ImageTrail';
import { runHeroEntranceAnimation } from '../../lib/animations/heroAnimations';

const TRAIL_ICONS = [
  '/trail/cursor-box.svg',
  '/trail/box-arrow-left.svg',
  '/trail/box-arrow-right-smoke.svg',
  '/trail/pen-tool.svg',
  '/trail/horizontal-resize.svg',
  '/trail/hand-tool.svg',
  '/trail/cursor-box.svg',
  '/trail/box-arrow-left.svg',
  '/trail/box-arrow-right-smoke.svg',
  '/trail/pen-tool.svg',
  '/trail/horizontal-resize.svg',
  '/trail/hand-tool.svg',
  '/trail/cursor-box.svg',
  '/trail/box-arrow-left.svg',
  '/trail/box-arrow-right-smoke.svg',
  '/trail/pen-tool.svg',
  '/trail/horizontal-resize.svg',
  '/trail/hand-tool.svg',
  '/trail/cursor-box.svg',
  '/trail/box-arrow-left.svg',
  '/trail/box-arrow-right-smoke.svg',
  '/trail/pen-tool.svg',
  '/trail/horizontal-resize.svg',
  '/trail/hand-tool.svg',
];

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

  // Run GSAP Entrance Animation on mount
  useEffect(() => {
    const cleanup = runHeroEntranceAnimation({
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

    return () => {
      cleanup();
    };
  }, []);

  return (
    <section
      id="hero-master-section"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-x-hidden bg-white text-[#0B0B0B] px-4 sm:px-8 md:px-16"
    >
      {/* 1. Background Graph Paper Grid & Wrinkled Paper Creases */}
      <div ref={gridRef} className="absolute inset-0">
        <HeroGrid />
      </div>

      {/* 2. Main Centered Hero Composition (h1, h2, portrait, annotation) centered to grid */}
      <main className="relative w-full z-10 my-auto flex flex-col items-center justify-center">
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

      {/* 4. Interactive Motion / Editor Cursor Image Trail */}
      <ImageTrail
        images={TRAIL_ICONS}
        imageWidth={64}
        imageHeight={64}
        threshold={36}
        duration={1.4}
      />
    </section>
  );
};
