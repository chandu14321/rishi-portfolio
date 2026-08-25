/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Lightswind iPhone 16 Pro mockup component.
 * Features titanium finishes, dynamic island, subtle glass reflection, and media rendering.
 */

import React from 'react';
import { cn } from '../../lib/utils';

export type Iphone16ProFinish = 'natural' | 'black' | 'white' | 'desert' | 'cosmic' | 'theme';

export interface Iphone16ProProps {
  width?: number;
  height?: number;
  src?: string;
  videoSrc?: string;
  finish?: Iphone16ProFinish;
  wallpaper?: string;
  showIsland?: boolean;
  showStatusBar?: boolean;
  showCamera?: boolean;
  islandWidth?: number;
  islandHeight?: number;
  frameColor?: string;
  frameDarkColor?: string;
  bezelColor?: string;
  screenRadius?: number;
  shadow?: boolean;
  rounded?: boolean;
  glassReflection?: boolean;
  rotate?: number;
  autoRotate?: boolean;
  hoverAnimation?: boolean;
  className?: string;
  contentClassName?: string;
  contentStyle?: React.CSSProperties;
  children?: React.ReactNode;
}

const finishBorderColors: Record<Iphone16ProFinish, string> = {
  natural: 'border-[#8e8d8a] bg-gradient-to-b from-[#b8b5ad] via-[#8e8d8a] to-[#6d6c69]',
  black: 'border-[#2d2d30] bg-gradient-to-b from-[#3a3a3d] via-[#222225] to-[#141416]',
  white: 'border-[#d8d8dc] bg-gradient-to-b from-[#f2f2f5] via-[#dcdce0] to-[#b8b8bc]',
  desert: 'border-[#c2b4a3] bg-gradient-to-b from-[#e2d5c3] via-[#c2b4a3] to-[#9a8c7b]',
  cosmic: 'border-[#d9651a] bg-gradient-to-b from-[#f97316] via-[#ea580c] to-[#c2410c]',
  theme: 'border-white/20 bg-gradient-to-b from-white/30 via-white/10 to-white/5',
};

export const Iphone16Pro: React.FC<Iphone16ProProps> = ({
  width = 380,
  height = 770,
  src,
  videoSrc,
  finish = 'natural',
  wallpaper,
  showIsland = true,
  showStatusBar = true,
  islandWidth = 110,
  islandHeight = 32,
  screenRadius = 46,
  shadow = true,
  glassReflection = true,
  rotate = 0,
  hoverAnimation = true,
  className,
  contentClassName,
  contentStyle,
  children,
}) => {
  return (
    <div
      className={cn(
        'relative inline-block transition-transform duration-500 select-none',
        hoverAnimation && 'hover:scale-[1.02] hover:-translate-y-1',
        className,
      )}
      style={{
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
      }}
    >
      {/* Outer Titanium Chassis Frame */}
      <div
        className={cn(
          'relative p-[11px] rounded-[56px] shadow-2xl transition-all duration-300',
          finishBorderColors[finish],
          shadow && 'shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(0,0,0,0.5)]',
        )}
        style={{
          width: `${width}px`,
          height: `${height}px`,
        }}
      >
        {/* Antenna band slits & metal bevel highlight */}
        <div className="absolute inset-0 rounded-[56px] ring-1 ring-white/25 pointer-events-none" />

        {/* Inner Black Bezel Frame */}
        <div
          className="relative w-full h-full bg-[#050505] p-[3.5px] overflow-hidden"
          style={{ borderRadius: `${screenRadius + 4}px` }}
        >
          {/* OLED Screen Area */}
          <div
            className={cn(
              'relative w-full h-full overflow-hidden bg-black flex items-center justify-center',
              wallpaper,
            )}
            style={{
              borderRadius: `${screenRadius}px`,
            }}
          >
            {/* Dynamic Island Pill */}
            {showIsland && (
              <div
                className="absolute top-3.5 left-1/2 -translate-x-1/2 z-40 bg-black flex items-center justify-between px-3.5 shadow-md border border-white/5"
                style={{
                  width: `${islandWidth}px`,
                  height: `${islandHeight}px`,
                  borderRadius: '20px',
                }}
              >
                {/* Front camera sensor */}
                <div className="w-3 h-3 rounded-full bg-[#0c0d14] ring-1 ring-blue-950/40 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-900/60" />
                </div>
                {/* FaceID dot indicator */}
                <div className="w-2.5 h-2.5 rounded-full bg-[#0c0d14]" />
              </div>
            )}

            {/* iOS Status Bar Time and Icons */}
            {showStatusBar && (
              <div className="absolute top-3.5 inset-x-7 z-30 flex items-center justify-between text-[11px] font-semibold text-white/90 pointer-events-none select-none">
                <span>9:41</span>
                <div className="flex items-center space-x-1.5 text-[10px]">
                  <span>5G</span>
                  <div className="w-4 h-2.5 border border-white/80 rounded-sm p-0.5 flex items-center">
                    <div className="w-full h-full bg-white rounded-xs" />
                  </div>
                </div>
              </div>
            )}

            {/* Screen Media: Video or Image or Custom Children */}
            {videoSrc ? (
              <video
                src={videoSrc}
                autoPlay
                muted
                loop
                playsInline
                className={cn('w-full h-full object-cover', contentClassName)}
                style={{
                  borderRadius: `${screenRadius}px`,
                  ...contentStyle,
                }}
              />
            ) : src ? (
              <img
                src={src}
                alt="iPhone screen display"
                className={cn('w-full h-full object-cover', contentClassName)}
                style={{
                  borderRadius: `${screenRadius}px`,
                  ...contentStyle,
                }}
                draggable={false}
              />
            ) : children ? (
              children
            ) : null}

            {/* Glass Lens Glare / Specular Highlight overlay */}
            {glassReflection && (
              <div
                className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
                style={{ borderRadius: `${screenRadius}px` }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
