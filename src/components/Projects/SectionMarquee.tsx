/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Infinite horizontal marquee band — black crumpled-paper treatment.
 *
 * Background:  /textures/black paper.png (crumpled black paper)
 * Grid:        bg-graph-grid-invert overlaid with mix-blend-screen
 *              (white lines glow through the dark texture)
 * Text/glyphs: white
 *
 * Uses GSAP fromTo for a perfectly seamless infinite loop.
 * Respects prefers-reduced-motion.
 */

import React, { useEffect, useRef } from "react";
import { initMarquee } from "../../lib/animations/projectsAnimations";

// ─── Separator Glyphs ────────────────────────────────────────────────────────

const GlyphStar: React.FC = () => (
  <svg
    viewBox="0 0 40 40"
    className="w-[18px] h-[18px] flex-shrink-0"
    style={{ fill: "rgba(255,255,255,0.9)" }}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20 1 C20 9 22 13 25 15 C29 12 33 10 39 20 C33 22 29 20 25 25 C22 27 20 31 20 39 C20 31 18 27 15 25 C11 20 7 22 1 20 C7 10 11 12 15 15 C18 13 20 9 20 1 Z" />
  </svg>
);

const GlyphDiamond: React.FC = () => (
  <svg
    viewBox="0 0 40 40"
    className="w-[11px] h-[11px] flex-shrink-0"
    style={{ fill: "rgba(255,255,255,0.7)" }}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M20 2 C20 12 28 20 38 20 C28 20 20 28 20 38 C20 28 12 20 2 20 C12 20 20 12 20 2 Z" />
  </svg>
);

// ─── Marquee item ─────────────────────────────────────────────────────────────

interface MarqueeItemProps {
  text: string;
}

const MarqueeItem: React.FC<MarqueeItemProps> = ({ text }) => (
  <span className="flex items-center gap-5 flex-shrink-0 px-6">
    <span
      className="font-display font-black uppercase leading-none text-white"
      style={{
        fontSize: "clamp(20px, 2.6vw, 38px)",
        letterSpacing: "-0.05em",
        fontStretch: "125%",
      }}
    >
      {text}
    </span>
    <span className="flex items-center gap-2 flex-shrink-0">
      <GlyphDiamond />
      <GlyphStar />
      <GlyphDiamond />
    </span>
  </span>
);

// ─── Component ───────────────────────────────────────────────────────────────

export interface SectionMarqueeProps {
  text: string;
  direction?: "ltr" | "rtl";
  /** Duration in seconds for one full loop pass — lower = faster */
  speed?: number;
}

const ITEMS_PER_COPY = 6;

export const SectionMarquee: React.FC<SectionMarqueeProps> = ({
  text,
  direction = "ltr",
  speed = 10,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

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
        <MarqueeItem key={i} text={text} />
      ))}
    </>
  );

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* 1. Black crumpled paper texture */}
      <img
        src="/textures/black paper.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
      />

      {/* 2. Inverted grid overlay — mix-blend-screen lets white lines glow on dark texture */}
      <div className="absolute inset-0 bg-graph-grid-invert mix-blend-screen pointer-events-none" />

      {/* 3. Marquee track */}
      <div
        ref={trackRef}
        className="relative flex items-center will-change-transform py-[14px]"
        style={{ whiteSpace: "nowrap" }}
      >
        <div className="flex items-center flex-shrink-0">{copyContent}</div>
        <div className="flex items-center flex-shrink-0" aria-hidden="true">
          {copyContent}
        </div>
      </div>
    </div>
  );
};
