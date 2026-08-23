/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import gsap from 'gsap';
import type { RefObject } from 'react';

export interface HeroAnimationRefs {
  containerRef: RefObject<HTMLElement | null>;
  gridRef: RefObject<HTMLDivElement | null>;
  subtitlesRef: RefObject<HTMLDivElement | null>;
  leftTextRef: RefObject<HTMLDivElement | null>;
  rightTextRef: RefObject<HTMLDivElement | null>;
  portraitRef: RefObject<HTMLDivElement | null>;
  annotationArrowRef: RefObject<SVGPathElement | null>;
  annotationTextRef: RefObject<HTMLDivElement | null>;
  graphicsRef: RefObject<HTMLDivElement | null>;
}

export const runHeroEntranceAnimation = (refs: HeroAnimationRefs) => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
    });

    // Reset initial states
    gsap.set(refs.containerRef.current, { opacity: 1 });
    
    if (refs.gridRef.current) {
      gsap.set(refs.gridRef.current, { opacity: 0 });
    }

    if (refs.subtitlesRef.current) {
      gsap.set(refs.subtitlesRef.current.children, { y: -12, opacity: 0 });
    }

    if (refs.leftTextRef.current) {
      const leftLetters = refs.leftTextRef.current.querySelectorAll('.char');
      gsap.set(leftLetters.length ? leftLetters : refs.leftTextRef.current, {
        y: 35,
        opacity: 0,
      });
    }

    if (refs.rightTextRef.current) {
      const rightLetters = refs.rightTextRef.current.querySelectorAll('.char');
      gsap.set(rightLetters.length ? rightLetters : refs.rightTextRef.current, {
        y: 35,
        opacity: 0,
      });
    }

    if (refs.portraitRef.current) {
      gsap.set(refs.portraitRef.current, {
        scale: 0.85,
        opacity: 0,
        y: 15,
      });
    }

    // Prepare Arrow Tip
    const arrowTip = document.querySelector('#arrow-tip-path') as SVGPathElement | null;
    if (arrowTip) {
      const tipLen = arrowTip.getTotalLength ? arrowTip.getTotalLength() : 30;
      gsap.set(arrowTip, {
        strokeDasharray: tipLen,
        strokeDashoffset: tipLen,
        opacity: 0,
      });
    }

    // Prepare Arrow Stem
    if (refs.annotationArrowRef.current) {
      const stemLen = refs.annotationArrowRef.current.getTotalLength
        ? refs.annotationArrowRef.current.getTotalLength()
        : 80;
      gsap.set(refs.annotationArrowRef.current, {
        strokeDasharray: stemLen,
        strokeDashoffset: stemLen,
        opacity: 0,
      });
    }

    // Prepare Name Handwriting Strokes
    const nameStrokes = refs.annotationTextRef.current
      ? Array.from(refs.annotationTextRef.current.querySelectorAll('.name-stroke')) as SVGPathElement[]
      : [];

    nameStrokes.forEach((path) => {
      const len = path.getTotalLength ? path.getTotalLength() : 35;
      gsap.set(path, {
        strokeDasharray: len + 1,
        strokeDashoffset: len + 1,
        opacity: 0,
      });
    });

    if (refs.graphicsRef.current) {
      gsap.set(refs.graphicsRef.current.children, {
        scale: 0,
        opacity: 0,
      });
    }

    // Sequence Timeline
    // Phase 1: Background Graph Paper
    tl.to(refs.gridRef.current, {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
    })

    // Phase 2: Top subtitle & year tags
    .to(refs.subtitlesRef.current ? refs.subtitlesRef.current.children : [], {
      y: 0,
      opacity: 1,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
    }, '-=0.4')

    // Phase 3: Major Typography Stagger & Portrait
    .to(refs.leftTextRef.current ? (refs.leftTextRef.current.querySelectorAll('.char').length ? refs.leftTextRef.current.querySelectorAll('.char') : refs.leftTextRef.current) : [], {
      y: 0,
      opacity: 1,
      stagger: 0.04,
      duration: 0.7,
      ease: 'power3.out',
    }, '-=0.3')
    .to(refs.portraitRef.current, {
      scale: 1,
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'back.out(1.4)',
    }, '-=0.5')
    .to(refs.rightTextRef.current ? (refs.rightTextRef.current.querySelectorAll('.char').length ? refs.rightTextRef.current.querySelectorAll('.char') : refs.rightTextRef.current) : [], {
      y: 0,
      opacity: 1,
      stagger: 0.04,
      duration: 0.7,
      ease: 'power3.out',
    }, '-=0.5')

    // Phase 4: Bottom Geometric Glyphs (Symbols)
    .to(refs.graphicsRef.current ? refs.graphicsRef.current.children : [], {
      scale: 1,
      opacity: 1,
      stagger: 0.1,
      duration: 0.5,
      ease: 'back.out(1.6)',
    }, '-=0.2')

    // Phase 5: AFTER Symbol Animation -> Arrow Animation & Human Handwriting
    // 5a. Arrow Tip Animation (draws tip first)
    .to(arrowTip || {}, {
      strokeDashoffset: 0,
      opacity: 1,
      duration: 0.22,
      ease: 'power2.out',
    }, '+=0.1')

    // 5b. Arrow Tail/Stem Animation (starts drawing from tip downward to tail)
    .to(refs.annotationArrowRef.current, {
      strokeDashoffset: 0,
      opacity: 1,
      duration: 0.35,
      ease: 'power1.inOut',
    }, '-=0.04');

    // 5c. Each Letter of "Rishi Charan" animates like a human writing strokes (summing to ~2.0s)
    if (nameStrokes.length > 0) {
      nameStrokes.forEach((stroke) => {
        const isDot = stroke.classList.contains('dot-stroke');
        tl.to(stroke, {
          strokeDashoffset: 0,
          opacity: 1,
          duration: isDot ? 0.06 : 0.105,
          ease: isDot ? 'none' : 'power1.out',
        }, isDot ? '+=0.02' : '+=0.01');
      });
    }

  }, refs.containerRef);

  return () => ctx.revert();
};
