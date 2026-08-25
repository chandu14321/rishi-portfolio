/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Full-Body 3D Kinetic Typography Wrap around the iPhone 16 Pro.
 * Multi-tier 3D cylindrical text bands wrapping from top to bottom
 * around the entire iPhone chassis on hover.
 */

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface IphoneTextWrapProps {
  isVisible: boolean;
  activeTitle?: string;
  activeCategory?: string;
}

const WORDS = Array.from({ length: 16 }, () => 'TAP');

export const IphoneTextWrap: React.FC<IphoneTextWrapProps> = ({
  isVisible,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768 || window.matchMedia('(hover: none)').matches;
    }
    return false;
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia('(hover: none)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const words = isMobile ? Array.from({ length: 10 }, () => 'TAP') : WORDS;
  const radius = isMobile ? 115 : 200;
  const count = words.length;
  const spacing = 360 / count;

  // ── Continuous 3D Rotation for the Ring ────────────────────────────────────
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    tweenRef.current = gsap.to(ring, {
      rotationY: '+=360',
      duration: isMobile ? 9 : 12,
      repeat: -1,
      ease: 'none',
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, [isMobile]);

  // ── Hover In / Out on Desktop; Always Continuous on Mobile ─────────────────
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (isMobile) {
      // Continuous on mobile version
      gsap.to(container, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    } else {
      // Hover controlled on desktop
      if (isVisible) {
        gsap.to(container, {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } else {
        gsap.to(container, {
          opacity: 0,
          scale: 0.9,
          duration: 0.3,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      }
    }
  }, [isVisible, isMobile]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center overflow-visible opacity-0"
      style={{
        perspective: '1000px',
        perspectiveOrigin: '50% 50%',
      }}
      aria-hidden="true"
    >
      {/* 3D Rotating Ring: On mobile positioned on the corner edge; on desktop across the top */}
      <div
        ref={ringRef}
        className="absolute left-1/2 top-1/2 flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
          transform: isMobile
            ? 'translate3d(95px, -235px, 0px) rotateZ(-14deg) rotateX(12deg)'
            : 'translate3d(0px, -270px, 0px) rotateZ(-10deg) rotateX(10deg)',
          width: 0,
          height: 0,
        }}
      >
        {words.map((word, index) => {
          const angleDeg = index * spacing;
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = Math.sin(angleRad) * radius;
          const z = Math.cos(angleRad) * radius;

          return (
            <div
              key={index}
              className="absolute flex items-center justify-center select-none"
              style={{
                transform: `translate3d(${x}px, 0px, ${z}px) rotateY(${angleDeg}deg)`,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'visible',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                className="font-display font-black uppercase text-[#DD0200] tracking-[-0.04em] px-2"
                style={{
                  fontSize: isMobile ? '16px' : 'clamp(18px, 2.2vw, 28px)',
                  textShadow:
                    '0 2px 14px rgba(0,0,0,0.95), 0 0 20px rgba(221,2,0,0.6)',
                  WebkitTextStroke: '0.5px rgba(221,2,0,0.5)',
                }}
              >
                {word}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
