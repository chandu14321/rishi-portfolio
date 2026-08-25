/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Handwritten Before / After comparison annotations.
 *
 * Layout:
 *
 *                  ┌──────────────┐
 *                  │              │
 *     Before  →    │     VIDEO    │    ←  After
 *                  │              │
 *                  │              │
 *                  └──────────────┘
 *
 * The annotations stay vertically centered against the comparison
 * viewport and point inward toward the central comparison divider.
 */

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export const CompareAnnotations: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const ctx = gsap.context(() => {
      /*
       * ---------------------------------------------------------------
       * WORD STROKES
       * ---------------------------------------------------------------
       *
       * Every path is treated as an individual handwritten stroke.
       *
       * We deliberately animate them one after another with a very
       * small overlap so the result feels hand-written rather than
       * mechanically revealed.
       */

      const beforeStrokes =
        gsap.utils.toArray<SVGPathElement>(".before-stroke");

      const afterStrokes = gsap.utils.toArray<SVGPathElement>(".after-stroke");

      const beforeArrow = gsap.utils.toArray<SVGPathElement>(".before-arrow");

      const afterArrow = gsap.utils.toArray<SVGPathElement>(".after-arrow");

      /*
       * Prepare a stroke for drawing.
       */
      const prepareStroke = (path: SVGPathElement) => {
        let length = 60;

        try {
          length = path.getTotalLength();
        } catch {
          // Fallback for unsupported SVG paths.
        }

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 1,
        });
      };

      [
        ...beforeStrokes,
        ...afterStrokes,
        ...beforeArrow,
        ...afterArrow,
      ].forEach(prepareStroke);

      /*
       * ---------------------------------------------------------------
       * BEFORE WORD
       * ---------------------------------------------------------------
       */

      const beforeTimeline = gsap.timeline({
        delay: 0.25,
      });

      beforeStrokes.forEach((path, index) => {
        const length = path.getTotalLength();

        /*
         * Longer strokes take slightly longer.
         */
        const duration = gsap.utils.clamp(0.18, 0.55, length / 220);

        /*
         * Tiny timing variation keeps it from looking robotic.
         */
        const variation =
          index % 3 === 0 ? 0.025 : index % 3 === 1 ? -0.015 : 0.01;

        beforeTimeline.to(
          path,
          {
            strokeDashoffset: 0,
            duration: duration + variation,
            ease: "power1.inOut",
          },
          index === 0 ? 0 : "-=0.035",
        );
      });

      /*
       * BEFORE arrow.
       *
       * Stem first.
       * Arrowhead immediately follows.
       */
      beforeArrow.forEach((path, index) => {
        const length = path.getTotalLength();

        beforeTimeline.to(
          path,
          {
            strokeDashoffset: 0,
            duration: index === 0 ? Math.min(0.55, length / 180) : 0.2,
            ease: index === 0 ? "power1.inOut" : "power2.out",
          },
          index === 0 ? "+=0.04" : "-=0.02",
        );
      });

      /*
       * ---------------------------------------------------------------
       * AFTER WORD
       * ---------------------------------------------------------------
       */

      const afterTimeline = gsap.timeline({
        delay: 0.38,
      });

      afterStrokes.forEach((path, index) => {
        const length = path.getTotalLength();

        const duration = gsap.utils.clamp(0.18, 0.55, length / 220);

        const variation =
          index % 3 === 0 ? 0.025 : index % 3 === 1 ? -0.015 : 0.01;

        afterTimeline.to(
          path,
          {
            strokeDashoffset: 0,
            duration: duration + variation,
            ease: "power1.inOut",
          },
          index === 0 ? 0 : "-=0.035",
        );
      });

      /*
       * AFTER arrow.
       */
      afterArrow.forEach((path, index) => {
        const length = path.getTotalLength();

        afterTimeline.to(
          path,
          {
            strokeDashoffset: 0,
            duration: index === 0 ? Math.min(0.55, length / 180) : 0.2,
            ease: index === 0 ? "power1.inOut" : "power2.out",
          },
          index === 0 ? "+=0.04" : "-=0.02",
        );
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="
        absolute
        inset-0
        z-[60]
        pointer-events-none
        select-none
        overflow-visible
      "
      aria-hidden="true"
    >
      {/* ================================================================= */}
      {/* BEFORE — LEFT SIDE                                               */}
      {/* ================================================================= */}

      <div
        className="
          absolute
          left-[-115px]
          top-1/2
          w-[115px]
          -translate-y-1/2

          sm:left-[-135px]
          sm:w-[135px]

          md:left-[-155px]
          md:w-[155px]

          lg:left-[-175px]
          lg:w-[175px]
        "
      >
        <svg
          viewBox="0 0 140 85"
          className="
            block
            h-auto
            w-full
            overflow-visible
          "
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ============================================================= */}
          {/* BEFORE — HANDWRITTEN WORD                                     */}
          {/* ============================================================= */}

          <g className="before-word" transform="translate(35, 4)">
            {/* B / first major stroke */}

            <path
              className="before-stroke"
              d="
                M 44 3
                L 43 5
                L 41 9
                L 41 13
                L 39 18
                L 37 20
                L 36 21
                L 34 22
                L 29 19
                L 32 19
                L 34 17
                L 34 14
                L 30 14
                L 29 14
                L 28 15
                L 27 17
                L 27 22
                L 29 23
                L 34 23
                L 37 22
                L 39 19
                L 40 25
                L 42 27
                L 42 20
                L 44 18
                L 47 17
                L 53 18
                L 52 23
                L 55 24
                L 57 23
                L 58 21
                L 59 18
                L 61 17
                L 64 18
                L 64 20
                L 65 23
                L 66 20
                L 70 16
                L 72 18
                L 75 19
                L 75 21
                L 77 23
                L 79 24
                L 82 24
                L 86 23
                L 88 22
                L 90 21
                L 91 19
                L 87 21
                L 84 22
                L 79 23
                L 77 21
                L 79 20
                L 80 19
                L 83 18
                L 84 15
                L 81 13
                L 79 14
                L 75 18
                L 72 15
                L 70 14
                L 66 16
                L 62 15
                L 58 17
                L 56 15
                L 50 15
                L 42 15
                L 43 11
                L 44 8
                L 49 6
                L 50 4
                L 48 2
                Z
              "
              fill="#dd0200"
              stroke="#dd0200"
              strokeWidth="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Second letter component */}

            <path
              className="before-stroke"
              d="
                M 11 0
                L 5 1
                L 2 3
                L 0 6
                L 3 5
                L 5 16
                L 5 23
                L 3 25
                L 10 26
                L 14 25
                L 17 24
                L 19 23
                L 21 22
                L 25 18
                L 25 15
                L 23 13
                L 20 12
                L 15 11
                L 21 7
                L 22 6
                L 22 5
                L 23 3
                L 21 1
                L 19 0
                Z
              "
              fill="#dd0200"
              stroke="#dd0200"
              strokeWidth="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Third component */}

            <path
              className="before-stroke"
              d="
                M 8 13
                L 19 13
                L 21 14
                L 23 17
                L 20 20
                L 17 22
                L 15 23
                L 13 24
                L 10 24
                L 9 25
                L 6 24
                L 6 18
                Z
              "
              fill="#dd0200"
              stroke="#dd0200"
              strokeWidth="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Fourth component */}

            <path
              className="before-stroke"
              d="
                M 11 2
                L 20 3
                L 20 5
                L 18 7
                L 15 9
                L 11 11
                L 8 12
                L 6 5
                L 8 3
                Z
              "
              fill="#dd0200"
              stroke="#dd0200"
              strokeWidth="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* ============================================================= */}
          {/* BEFORE — ARROW                                                */}
          {/* ============================================================= */}

          <path
            className="
              before-arrow
              stroke-[#dd0200]
            "
            d="
              M 15 67
              C 35 68
                52 61
                74 48
                C 83 43
                89 39
                96 34
            "
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            className="
              before-arrow
              stroke-[#dd0200]
            "
            d="
              M 82 34
              L 98 33
              L 92 47
            "
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* ================================================================= */}
      {/* AFTER — RIGHT SIDE                                               */}
      {/* ================================================================= */}

      <div
        className="
          absolute
          right-[-115px]
          top-1/2
          w-[115px]
          -translate-y-1/2

          sm:right-[-135px]
          sm:w-[135px]

          md:right-[-155px]
          md:w-[155px]

          lg:right-[-175px]
          lg:w-[175px]
        "
      >
        <svg
          viewBox="0 0 140 85"
          className="
            block
            h-auto
            w-full
            overflow-visible
          "
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ============================================================= */}
          {/* AFTER — HANDWRITTEN WORD                                      */}
          {/* ============================================================= */}

          <g className="after-word" transform="translate(10, 36)">
            {/* First letter */}

            <path
              className="after-stroke"
              d="
                M 31 4
                L 28 7
                L 27 10
                L 26 16
                L 23 17
                L 24 19
                L 27 19
                L 28 22
                L 30 27
                L 30 24
                L 29 18
                L 31 16
                L 34 15
                L 38 16
                L 38 19
                L 39 21
                L 41 23
                L 45 23
                L 50 20
                L 54 23
                L 56 23
                L 60 21
                L 62 21
                L 64 23
                L 65 20
                L 69 16
                L 73 20
                L 76 20
                L 78 18
                L 73 18
                L 71 16
                L 71 15
                L 69 14
                L 67 15
                L 62 16
                L 61 19
                L 59 20
                L 57 21
                L 53 20
                L 55 19
                L 56 18
                L 57 16
                L 56 14
                L 52 14
                L 50 16
                L 49 19
                L 47 20
                L 45 21
                L 40 20
                L 40 15
                L 42 13
                L 47 11
                L 42 12
                L 41 9
                L 42 5
                L 40 5
                L 40 7
                L 39 8
                L 39 11
                L 37 13
                L 34 14
                L 30 15
                L 29 11
                L 30 8
                L 32 6
                L 34 6
                L 34 4
                Z
              "
              fill="#dd0200"
              stroke="#dd0200"
              strokeWidth="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Second component */}

            <path
              className="after-stroke"
              d="
                M 11 1
                L 10 3
                L 7 11
                L 5 17
                L 0 20
                L 3 23
                L 4 26
                L 6 20
                L 8 18
                L 10 17
                L 15 16
                L 18 16
                L 19 18
                L 19 20
                L 20 22
                L 22 23
                L 21 21
                L 20 18
                L 21 14
                L 24 12
                L 20 13
                L 18 11
                L 17 8
                L 16 3
                L 15 1
                Z
              "
              fill="#dd0200"
              stroke="#dd0200"
              strokeWidth="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Third component */}

            <path
              className="after-stroke"
              d="
                M 13 4
                L 15 6
                L 17 12
                L 15 14
                L 9 16
                L 8 14
                L 10 11
                L 10 9
                Z
              "
              fill="#dd0200"
              stroke="#dd0200"
              strokeWidth="0.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* ============================================================= */}
          {/* AFTER — ARROW                                                 */}
          {/* ============================================================= */}

          <path
            className="
              after-arrow
              stroke-[#dd0200]
            "
            d="
              M 125 67
              C 106 67
                89 61
                68 48
                C 59 43
                51 39
                44 34
            "
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            className="
              after-arrow
              stroke-[#dd0200]
            "
            d="
              M 58 34
              L 42 33
              L 48 47
            "
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
