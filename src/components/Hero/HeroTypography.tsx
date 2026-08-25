/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { HeroPortrait } from "./HeroPortrait";
import { HeroAnnotation } from "./HeroAnnotation";

interface HeroTypographyProps {
  subtitlesRef?: React.RefObject<HTMLDivElement | null>;
  leftTextRef?: React.RefObject<HTMLDivElement | null>;
  rightTextRef?: React.RefObject<HTMLDivElement | null>;
  portraitRef?: React.RefObject<HTMLDivElement | null>;
  annotationArrowRef?: React.RefObject<SVGPathElement | null>;
  annotationTextRef?: React.RefObject<HTMLDivElement | null>;
  graphicsRef?: React.RefObject<HTMLDivElement | null>;
  roleTitle?: string;
  year?: string;
  name?: string;
}

export const HeroTypography: React.FC<HeroTypographyProps> = ({
  subtitlesRef,
  leftTextRef,
  rightTextRef,
  portraitRef,
  annotationArrowRef,
  annotationTextRef,
  graphicsRef,
  roleTitle = "EDITOR / MOTION DESIGNER",
  year = "2026",
  name = "Rishi Charan",
}) => {
  return (
    <div
      id="hero-typography-container"
      className="relative w-full max-w-[1260px] mx-auto flex flex-col items-center justify-center px-4 sm:px-8 md:px-12 lg:px-16 z-10 select-none py-4 sm:py-6 md:py-8"
    >
      {/* Top Header Row: Left: EDITOR / MOTION DESIGNER  |  Right: 2026 (Flush aligned with PORTFOLIO outer edges) */}
      <div
        ref={subtitlesRef as React.Ref<HTMLDivElement>}
        className="w-full flex items-baseline justify-between mb-0.5 pb-0 px-0 text-[#D9D9D9]"
      >
        {/* Left Subtitle aligned with outer edge of P */}
        <div className="flex items-center">
          <h2
            id="hero-role-title"
            className="font-extended text-[15px] sm:text-[17px] md:text-[21px] lg:text-[25px] xl:text-[28px] font-medium uppercase text-[#A99B9A] tracking-[-0.01em] leading-none translate-y-[40px] translate-x-[-35px]"
          >
            {roleTitle}
          </h2>
        </div>

        {/* Right Year Tag aligned with outer edge of O */}
        <div className="flex items-center">
          <span
            id="hero-year-tag"
            className="font-extended text-[15px] sm:text-[17px] md:text-[21px] lg:text-[25px] xl:text-[28px] font-medium text-[#DD0200] tracking-[-0.01em] leading-none translate-y-[40px] translate-x-[35px]"
          >
            {year}
          </span>
        </div>
      </div>

      {/* Main Monumental Wordmark: PORTF + [PORTRAIT] + LIO */}
      <div
        id="hero-main-title"
        className="relative w-full flex items-center justify-center text-[#D9D9D9] mt-[-2px] mb-1"
      >
        {/* Left Typography Block: PORTF with ultra-tight negative letter spacing */}
        <div
          ref={leftTextRef as React.Ref<HTMLDivElement>}
          className="flex-1 flex justify-end items-center overflow-visible pr-0"
        >
          <h1
            className="font-display font-black text-[13.5vw] sm:text-[12vw] md:text-[11vw] lg:text-[132px] xl:text-[152px] 2xl:text-[164px] leading-[0.82] uppercase flex items-center text-[#D9D9D9]"
            style={{ letterSpacing: "-0.085em" }}
          >
            <span className="char inline-block">P</span>
            <span className="char inline-block">O</span>
            <span className="char inline-block">R</span>
            <span className="char inline-block">T</span>
            <span className="char inline-block">F</span>
          </h1>
        </div>

        {/* Integrated Stylized Portrait sitting snugly between F and L (enlarged by +30%) */}
        <div
          ref={portraitRef as React.Ref<HTMLDivElement>}
          className="relative -ml-2 sm:-ml-3.5 md:-ml-4 -mr-3 sm:-mr-5 md:-mr-6 flex-shrink-0 flex items-center justify-center -my-6 sm:-my-8 md:-my-10"
          style={{
            width: "clamp(138px, 21.8vw, 278px)",
            height: "clamp(150px, 23.4vw, 299px)",
          }}
        >
          <HeroPortrait />

          {/* Absolute Positioned Annotation anchored beneath the Portrait SVG */}
          <div className="absolute top-[80%] sm:top-[82%] left-[44%] sm:left-[47%] pointer-events-none z-20">
            <HeroAnnotation
              arrowRef={annotationArrowRef}
              textRef={annotationTextRef}
              name={name}
            />
          </div>
        </div>

        {/* Right Typography Block: LIO with ultra-tight negative letter spacing */}
        <div
          ref={rightTextRef as React.Ref<HTMLDivElement>}
          className="flex-1 flex justify-start items-center overflow-visible pl-0"
        >
          <h1
            className="font-display font-black text-[13.5vw] sm:text-[12vw] md:text-[11vw] lg:text-[132px] xl:text-[152px] 2xl:text-[164px] leading-[0.82] uppercase flex items-center text-[#D9D9D9]"
            style={{ letterSpacing: "-0.085em" }}
          >
            <span className="char inline-block">L</span>
            <span className="char inline-block">I</span>
            <span className="char inline-block">O</span>
          </h1>
        </div>
      </div>
    </div>
  );
};
