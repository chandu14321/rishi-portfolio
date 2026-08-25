/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface HeroAnnotationProps {
  arrowRef?: React.RefObject<SVGPathElement | null>;
  textRef?: React.RefObject<HTMLDivElement | null>;
  name?: string;
}

export const HeroAnnotation: React.FC<HeroAnnotationProps> = ({
  arrowRef,
  textRef,
}) => {
  return (
    <div
      id="hero-handwritten-annotation"
      className="relative flex items-center justify-start select-none pt-0 pointer-events-none"
    >
      {/* Hand-Drawn Vector Arrow pointing directly up at the face chin */}
      <div className="relative w-7 sm:w-8 md:w-9 lg:w-10 h-16 sm:h-18 md:h-20 flex-shrink-0 ">
        <svg
          viewBox="0 0 45 75"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Arrow Tip Barbs (Animates first towards the chin) */}
          <path
            id="arrow-tip-path"
            className="arrow-tip stroke-[#DD0200]"
            d="M 9 20 L 17 12 L 25 19"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arrow Stem: drawn starting directly from tip (17, 12) downward to tail (34, 68) */}
          <path
            ref={arrowRef as React.Ref<SVGPathElement>}
            id="arrow-stem-path"
            className="arrow-stem stroke-[#DD0200]"
            d="M 17 12 C 10 36 14 62 34 68"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Human-like Handwritten Name Stroke Vector: "Rishi Charan" matching natural casual pen handwriting */}
      <div
        ref={textRef as React.Ref<HTMLDivElement>}
        id="hero-name-strokes-container"
        className="flex items-center pt-8 sm:pt-10 md:pt-11 pl-1.5 mt-5"
        style={{ marginLeft: "-70px" }}
      >
        <svg
          viewBox="0 0 185 40"
          className="w-[220px] sm:w-[266px] md:w-[311px] lg:w-[356px] h-auto overflow-visible -rotate-1"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Traced Handwritten Strokes for "Rishi Charan" from reference image */}
          <path
            className="name-stroke"
            d="M 42.89 20.54 L 43.50 19.64 L 47.21 18.44 L 49.82 18.44 L 52.13 20.04 L 51.63 22.35 L 45.50 26.87 L 44.10 26.77 L 43.40 20.54"
            stroke="#DD0200"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 44.30 26.97 L 44.70 32.29"
            stroke="#DD0200"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 46.21 26.67 L 50.53 29.98 L 53.14 30.89"
            stroke="#DD0200"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 55.95 27.27 L 56.65 30.79 L 57.25 31.19 L 58.26 30.79"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke dot-stroke"
            d="M 56.05 23.46 L 56.15 23.46"
            stroke="#DD0200"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 60.37 31.99 L 62.88 31.99 L 64.99 30.69 L 64.68 29.38 L 60.47 28.08 L 61.37 26.27 L 63.58 25.36"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 67.29 20.24 L 68.60 29.38 L 69.50 29.38 L 71.01 27.67 L 72.52 27.27 L 74.53 30.69 L 76.13 31.09"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 68.90 30.89 L 68.90 29.68"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke dot-stroke"
            d="M 78.44 23.56 L 78.54 23.56"
            stroke="#DD0200"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 78.44 27.07 L 79.14 30.99"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 99.53 19.14 L 98.83 18.54 L 96.62 18.84 L 92.20 22.25 L 89.59 26.57 L 89.19 30.69 L 91.29 33.00 L 94.81 33.30 L 98.32 32.29 L 102.24 30.18"
            stroke="#DD0200"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 103.65 21.35 L 104.65 31.09"
            stroke="#DD0200"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 104.75 29.48 L 106.76 27.77 L 108.06 27.57 L 110.37 30.79 L 111.78 30.79 L 113.19 30.18 L 114.09 27.57 L 115.50 26.97 L 116.30 29.08 L 114.49 31.09 L 113.59 31.09 L 113.19 30.38"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 116.10 29.38 L 118.21 30.79 L 120.32 30.28"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 121.22 26.67 L 122.02 28.18 L 122.22 30.59"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 124.33 25.97 L 122.02 27.97"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 133.17 26.37 L 133.67 27.67 L 133.27 29.18 L 130.66 29.48 L 129.15 27.97 L 128.85 26.47 L 127.75 26.17 L 126.04 28.38 L 126.04 29.68 L 126.64 30.08 L 129.15 28.08"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="name-stroke"
            d="M 142.11 29.08 L 139.60 29.18 L 136.88 25.77 L 135.78 25.87 L 133.87 27.47"
            stroke="#DD0200"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
