/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface HeroGraphicsProps {
  graphicsRef?: React.RefObject<HTMLDivElement | null>;
}

export const HeroGraphics: React.FC<HeroGraphicsProps> = ({
  graphicsRef,
}) => {
  return (
    <div
      id="hero-bottom-graphics"
      ref={graphicsRef as React.Ref<HTMLDivElement>}
      className="flex items-center justify-center space-x-[2px] select-none"
    >
      {/* 1. 8-Pointed Starburst (Scaled down 30%) */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          className="w-10.5 h-10.5 sm:w-12 sm:h-12 md:w-13.75 md:h-13.75 fill-[#0B0B0B]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Exact 8-pointed star with 4 primary points and 4 secondary diagonal points */}
          <path d="M20 1 
                   C20 9 22 13 25 15 
                   C29 12 33 10 39 20 
                   C33 22 29 20 25 25 
                   C22 27 20 31 20 39 
                   C20 31 18 27 15 25 
                   C11 20 7 22 1 20 
                   C7 10 11 12 15 15 
                   C18 13 20 9 20 1 Z" />
        </svg>
      </div>

      {/* 2. 4-Pointed Star Diamond (Scaled down 30%) */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          className="w-9.25 h-9.25 sm:w-10.5 sm:h-10.5 md:w-12.5 md:h-12.5 fill-[#0B0B0B]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M20 2 C20 12 28 20 38 20 C28 20 20 28 20 38 C20 28 12 20 2 20 C12 20 20 12 20 2 Z" />
        </svg>
      </div>

      {/* 3. 4-Lobed Clover / Club Glyph (Scaled down 30%) */}
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          className="w-10.5 h-10.5 sm:w-12 sm:h-12 md:w-13.25 md:h-13.25 fill-[#0B0B0B]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* 4 circular rounded lobes meeting tightly at center */}
          <circle cx="20" cy="10" r="7.5" />
          <circle cx="20" cy="30" r="7.5" />
          <circle cx="10" cy="20" r="7.5" />
          <circle cx="30" cy="20" r="7.5" />
          <rect x="13.5" y="13.5" width="13" height="13" />
        </svg>
      </div>
    </div>
  );
};
