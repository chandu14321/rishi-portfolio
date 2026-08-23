/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PortraitPaths, PortraitHairMask } from './PortraitPaths';

interface HeroPortraitProps {
  className?: string;
}

export const HeroPortrait: React.FC<HeroPortraitProps> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const faceGroupRef = useRef<SVGGElement>(null);
  const leftEyeRef = useRef<SVGGElement>(null);
  const rightEyeRef = useRef<SVGGElement>(null);
  const leftPupilRef = useRef<SVGPathElement>(null);
  const rightPupilRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Natural Blink Animation Timeline (independent of gaze)
      const blinkTl = gsap.timeline({
        repeat: -1,
      });

      blinkTl
        // Initial pause
        .to({}, { duration: 3 })
        // First normal blink
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 0.08,
          transformOrigin: 'center center',
          duration: 0.1,
          ease: 'power2.in',
        })
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 1,
          transformOrigin: 'center center',
          duration: 0.12,
          ease: 'power2.out',
        })
        // Wait
        .to({}, { duration: 4.5 })
        // Second normal blink
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 0.08,
          transformOrigin: 'center center',
          duration: 0.1,
          ease: 'power2.in',
        })
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 1,
          transformOrigin: 'center center',
          duration: 0.12,
          ease: 'power2.out',
        })
        // Wait
        .to({}, { duration: 3.5 })
        // Double blink
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 0.08,
          transformOrigin: 'center center',
          duration: 0.1,
          ease: 'power2.in',
        })
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 1,
          transformOrigin: 'center center',
          duration: 0.12,
          ease: 'power2.out',
        })
        .to({}, { duration: 0.15 })
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 0.08,
          transformOrigin: 'center center',
          duration: 0.09,
          ease: 'power2.in',
        })
        .to([leftEyeRef.current, rightEyeRef.current], {
          scaleY: 1,
          transformOrigin: 'center center',
          duration: 0.11,
          ease: 'power2.out',
        })
        // Long wait before loop repeats
        .to({}, { duration: 5.5 });

      // 2. Pupil/Gaze Direction Animation Timeline (independent of blink)
      const pupilTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1,
      });

      pupilTl
        // Natural initial pause
        .to({}, { duration: 1.8 })

        // Look left
        .to([leftPupilRef.current, rightPupilRef.current], {
          x: -4,
          y: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        })

        // Look left for a moment
        .to({}, { duration: 1.2 })

        // Return to center
        .to([leftPupilRef.current, rightPupilRef.current], {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        })

        // Stay centered
        .to({}, { duration: 1.8 })

        // Slight glance right
        .to([leftPupilRef.current, rightPupilRef.current], {
          x: 3,
          y: -1,
          duration: 0.5,
          ease: 'power2.inOut',
        })

        // Hold
        .to({}, { duration: 1.0 })

        // Return to center
        .to([leftPupilRef.current, rightPupilRef.current], {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="hero-integrated-portrait"
      ref={containerRef}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: '100%', height: '100%' }}
    >
      <svg
        viewBox="0 0 1254 1254"
        className="w-full h-full object-contain overflow-visible drop-shadow-xs"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <PortraitHairMask />
        </defs>
        <g ref={faceGroupRef}>
          <PortraitPaths
            leftEyeRef={leftEyeRef}
            rightEyeRef={rightEyeRef}
            leftPupilRef={leftPupilRef}
            rightPupilRef={rightPupilRef}
          />
        </g>
      </svg>
    </div>
  );
};
