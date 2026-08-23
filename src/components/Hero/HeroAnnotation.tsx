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
      <div className="relative w-7 sm:w-8 md:w-9 lg:w-10 h-16 sm:h-18 md:h-20 flex-shrink-0 mt-[35px]">
        <svg
          viewBox="0 0 45 75"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Arrow Tip Barbs (Animates first towards the chin) */}
          <path
            id="arrow-tip-path"
            className="arrow-tip stroke-[#0B0B0B]"
            d="M 9 20 L 17 12 L 25 19"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arrow Stem: drawn starting directly from tip (17, 12) downward to tail (34, 68) */}
          <path
            ref={arrowRef as React.Ref<SVGPathElement>}
            id="arrow-stem-path"
            className="arrow-stem stroke-[#0B0B0B]"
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
        className="flex items-center pt-8 sm:pt-10 md:pt-11 pl-1.5 mt-15"
      >
        <svg
          viewBox="0 0 185 40"
          className="w-[145px] sm:w-[175px] md:w-[205px] lg:w-[235px] h-auto overflow-visible -rotate-1"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Word 1: Rishi */}
          {/* R: Stroke 1 - Vertical downstroke */}
          <path
            className="name-stroke"
            d="M 8 10.5 C 7.8 17, 7.3 24, 7 32"
            stroke="#0B0B0B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* R: Stroke 2 - Top rounded loop */}
          <path
            className="name-stroke"
            d="M 7.5 10.5 C 13.5 8.5, 21.5 9.5, 21.5 16 C 21.5 21, 14.5 21.5, 8 21.5"
            stroke="#0B0B0B"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* R: Stroke 3 - Kick leg */}
          <path
            className="name-stroke"
            d="M 14 21.5 C 16.5 24.5, 19.5 28.5, 23 32"
            stroke="#0B0B0B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* i: Stroke 4 - Downstem */}
          <path
            className="name-stroke"
            d="M 29 18.5 L 29 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* i: Stroke 5 - Dot */}
          <path
            className="name-stroke dot-stroke"
            d="M 29 13.5 L 29.3 14.3"
            stroke="#0B0B0B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* s: Stroke 6 - Natural handwritten 's' */}
          <path
            className="name-stroke"
            d="M 41.5 19.5 C 39.5 18, 35 18, 35 22 C 35 25.5, 42.5 25, 42.5 29 C 42.5 32.5, 36.5 33, 34 31"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* h: Stroke 7 - Tall ascender downstroke */}
          <path
            className="name-stroke"
            d="M 48.5 9.5 L 48.5 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* h: Stroke 8 - Arch & downward leg */}
          <path
            className="name-stroke"
            d="M 48.5 21.5 C 51.5 18.5, 57.5 18.5, 57.5 23.5 L 57.5 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* i: Stroke 9 - Downstem */}
          <path
            className="name-stroke"
            d="M 64.5 18.5 L 64.5 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* i: Stroke 10 - Dot */}
          <path
            className="name-stroke dot-stroke"
            d="M 64.5 13.5 L 64.8 14.3"
            stroke="#0B0B0B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Word 2: Charan */}
          {/* C: Stroke 11 - Casual printed capital C (similar to 'S' style in reference) */}
          <path
            className="name-stroke"
            d="M 88 12.5 C 83.5 9.5, 74 11.5, 73.5 21 C 72.5 29.5, 82 32.5, 88.5 29.5"
            stroke="#0B0B0B"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* h: Stroke 12 - Tall ascender downstroke */}
          <path
            className="name-stroke"
            d="M 95.5 9.5 L 95.5 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* h: Stroke 13 - Arch & downward leg */}
          <path
            className="name-stroke"
            d="M 95.5 21.5 C 98.5 18.5, 104.5 18.5, 104.5 23.5 L 104.5 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* a: Stroke 14 - Round body loop (matching 'a' in Raagav/Sundar) */}
          <path
            className="name-stroke"
            d="M 119 21 C 116.5 18.5, 111 19, 111 25 C 111 31, 116.5 31.5, 119 28"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* a: Stroke 15 - Right downstem */}
          <path
            className="name-stroke"
            d="M 119 19 L 119 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* r: Stroke 16 - Short downstem (matching 'r' in Sundar) */}
          <path
            className="name-stroke"
            d="M 127.5 19 L 127.5 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* r: Stroke 17 - Top curved hook */}
          <path
            className="name-stroke"
            d="M 127.5 22.5 C 129.5 19.5, 133.5 19, 136.5 20.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* a: Stroke 18 - Round body loop (matching 'a' in Raagav/Sundar) */}
          <path
            className="name-stroke"
            d="M 149 21 C 146.5 18.5, 141 19, 141 25 C 141 31, 146.5 31.5, 149 28"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* a: Stroke 19 - Right downstem */}
          <path
            className="name-stroke"
            d="M 149 19 L 149 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* n: Stroke 20 - Short downstem (matching 'n' in Sundar) */}
          <path
            className="name-stroke"
            d="M 157.5 19 L 157.5 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* n: Stroke 21 - Arch & right downstem */}
          <path
            className="name-stroke"
            d="M 157.5 22.5 C 160.5 19, 166.5 19, 166.5 23.5 L 166.5 31.5"
            stroke="#0B0B0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
