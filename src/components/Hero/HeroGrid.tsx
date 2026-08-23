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
      {/* 1. Base Layer: The Wrinkled Paper Image */}
      <img
        src="/textures/marjan-blan-_kUxT8WkoeY-unsplash (2).jpg"
        alt="Wrinkled paper background texture1"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
      />

      {/* 2. On Top of the Paper: Crisp Architectural Grid Lines (#D7D7D7) */}
      <div className="absolute inset-0 bg-graph-grid opacity-100 mix-blend-multiply pointer-events-none" />
    </div>
  );
};
