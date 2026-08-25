/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

export const HeroGrid: React.FC = () => {
  return (
    <div
      id="hero-grid-canvas"
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      {/* 1. Base Dark Texture Overlay (Coffee Bean & Black Cherry paper texture) */}
      <img
        src="/textures/black paper.png"
        alt="Dark texture background"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none opacity-40 mix-blend-overlay"
      />

      {/* 2. Crisp Architectural Grid Lines in Alabaster Grey */}
      <div className="absolute inset-0 bg-graph-grid-invert pointer-events-none opacity-80" />
    </div>
  );
};
