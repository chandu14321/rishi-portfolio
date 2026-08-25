/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Before / After drag comparison component.
 * Built from scratch — no third-party comparison library.
 *
 * Two media layers (before/after) are overlaid.
 * A vertical clip-path on the "after" layer is controlled by the drag handle.
 * Works with mouse, trackpad, and touch via Pointer Events API.
 *
 * When both sides are videos they are played simultaneously.
 * The currentTime is nudged to stay in sync on load.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';

// ─── Placeholder panel (used when before/after media is null) ─────────────────

interface PlaceholderPanelProps {
  label: 'BEFORE' | 'AFTER';
  accentColor: string;
}

const PlaceholderPanel: React.FC<PlaceholderPanelProps> = ({ label, accentColor }) => (
  <div className="absolute inset-0 bg-graph-grid flex items-center justify-center select-none">
    <span
      className="font-display font-black uppercase text-[#0B0B0B]"
      style={{
        fontSize: 'clamp(40px, 8vw, 96px)',
        letterSpacing: '-0.075em',
        fontStretch: '125%',
        opacity: 0.07,
      }}
    >
      {label}
    </span>
    <div
      className="absolute top-0 left-0 right-0"
      style={{ height: '3px', background: accentColor }}
    />
    <p
      className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono-code text-[#8f8582] uppercase"
      style={{ fontSize: '9px', letterSpacing: '0.18em' }}
    >
      {label}
    </p>
  </div>
);

// ─── Component ────────────────────────────────────────────────────────────────

export interface BeforeAfterProps {
  beforeSrc: string | null;
  afterSrc: string | null;
  beforeIsVideo?: boolean;
  afterIsVideo?: boolean;
  accentColor?: string;
  /** Whether the comparison is currently visible (pauses videos when hidden) */
  isActive?: boolean;
}

export const BeforeAfter: React.FC<BeforeAfterProps> = ({
  beforeSrc,
  afterSrc,
  beforeIsVideo = false,
  afterIsVideo = false,
  accentColor = '#dd0200',
  isActive = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const beforeVideoRef = useRef<HTMLVideoElement | null>(null);
  const afterVideoRef = useRef<HTMLVideoElement | null>(null);

  // Position of the drag divider — percentage of container width (0–100)
  const [dividerPct, setDividerPct] = useState(50);
  const isDraggingRef = useRef(false);
  const dividerPctRef = useRef(50);

  // ── Sync divider percentage ref ───────────────────────────────────────────
  dividerPctRef.current = dividerPct;

  // ── Video play/pause based on isActive ────────────────────────────────────
  useEffect(() => {
    const bv = beforeVideoRef.current;
    const av = afterVideoRef.current;
    if (!bv && !av) return;
    if (isActive) {
      bv?.play().catch(() => {});
      av?.play().catch(() => {});
    } else {
      bv?.pause();
      av?.pause();
    }
  }, [isActive]);

  // ── Sync video currentTime on load ────────────────────────────────────────
  const handleVideoLoaded = useCallback(() => {
    const bv = beforeVideoRef.current;
    const av = afterVideoRef.current;
    if (bv && av && Math.abs(bv.currentTime - av.currentTime) > 0.1) {
      av.currentTime = bv.currentTime;
    }
  }, []);

  // ── Pointer drag logic ────────────────────────────────────────────────────

  const getPctFromPointerX = (clientX: number): number => {
    const container = containerRef.current;
    if (!container) return 50;
    const rect = container.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    return Math.max(2, Math.min(98, pct)); // clamp with 2% padding
  };

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    setDividerPct(getPctFromPointerX(e.clientX));
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    setDividerPct(getPctFromPointerX(e.clientX));
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none touch-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Before and after comparison. Drag to reveal."
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(dividerPct)}
    >
      {/* ── Before layer (full width, sits underneath) ── */}
      <div className="absolute inset-0">
        {beforeSrc ? (
          beforeIsVideo ? (
            <video
              ref={beforeVideoRef}
              src={beforeSrc}
              muted
              loop
              playsInline
              autoPlay={isActive}
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={handleVideoLoaded}
            />
          ) : (
            <img
              src={beforeSrc}
              alt="Before"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />
          )
        ) : (
          <PlaceholderPanel label="BEFORE" accentColor={accentColor} />
        )}
      </div>

      {/* ── After layer — clipped to dividerPct from left ── */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - dividerPct}% 0 0)` }}
      >
        {afterSrc ? (
          afterIsVideo ? (
            <video
              ref={afterVideoRef}
              src={afterSrc}
              muted
              loop
              playsInline
              autoPlay={isActive}
              className="absolute inset-0 w-full h-full object-cover"
              onLoadedData={handleVideoLoaded}
            />
          ) : (
            <img
              src={afterSrc}
              alt="After"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />
          )
        ) : (
          <PlaceholderPanel label="AFTER" accentColor={accentColor} />
        )}
      </div>

      {/* ── Divider handle ── */}
      <div
        className="absolute top-0 bottom-0 w-px bg-white z-10 pointer-events-none"
        style={{ left: `${dividerPct}%` }}
        aria-hidden="true"
      >
        {/* Grip circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-black/20 flex items-center justify-center shadow-md">
          {/* Arrow icons */}
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path d="M4 5H0M0 5L2.5 2.5M0 5L2.5 7.5" stroke="#0B0B0B" strokeWidth="1.2" strokeLinecap="round"/>
            <path d="M10 5H14M14 5L11.5 2.5M14 5L11.5 7.5" stroke="#0B0B0B" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      {/* ── Before / After labels ── */}
      <div
        className="absolute top-3 left-3 font-mono-code text-white"
        style={{ fontSize: '9px', letterSpacing: '0.18em', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}
        aria-hidden="true"
      >
        BEFORE
      </div>
      <div
        className="absolute top-3 right-3 font-mono-code text-white"
        style={{ fontSize: '9px', letterSpacing: '0.18em', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}
        aria-hidden="true"
      >
        AFTER
      </div>
    </div>
  );
};
