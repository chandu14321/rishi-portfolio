/**
 * Aceternity UI — Compare component (hover + drag slider).
 * Clean implementation without framer-motion.
 *
 * slideMode="hover"  → divider follows mouse X (no click needed)
 * slideMode="drag"   → classic pointer-capture drag
 *
 * Handles null/undefined images — renders a dark placeholder in that case.
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';

export interface CompareProps {
  firstImage?: string | null;
  secondImage?: string | null;
  className?: string;
  firstImageClassName?: string;
  secondImageClassname?: string;
  initialSliderPercentage?: number;
  slideMode?: 'hover' | 'drag';
  showHandlebar?: boolean;
  firstLabel?: string;
  secondLabel?: string;
}

const isVideoUrl = (url?: string | null): boolean => {
  if (!url) return false;
  return /\.(webm|mp4|mov|ogg|m4v)(\?.*)?$/i.test(url);
};

// ── Placeholder (used when image src is null) ─────────────────────────────────
const SlotPlaceholder: React.FC<{ label: string }> = ({ label }) => (
  <div className="absolute inset-0 bg-[#111] flex items-center justify-center select-none">
    <span
      className="font-mono-code text-white/20 uppercase"
      style={{ fontSize: '9px', letterSpacing: '0.25em' }}
    >
      {label}
    </span>
  </div>
);

// ── Handlebar ─────────────────────────────────────────────────────────────────
const Handlebar: React.FC<{ pct: number }> = ({ pct }) => (
  <div
    className="absolute top-0 bottom-0 z-20 pointer-events-none"
    style={{ left: `${pct}%` }}
    aria-hidden="true"
  >
    {/* Vertical line */}
    <div className="absolute inset-y-0 left-0 w-px bg-white/60" />
    {/* Grip circle */}
    <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-black/10 shadow-lg flex items-center justify-center">
      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
        <path d="M5 5H0M0 5L2.5 2.5M0 5L2.5 7.5" stroke="#111" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M11 5H16M16 5L13.5 2.5M16 5L13.5 7.5" stroke="#111" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
export const Compare: React.FC<CompareProps> = ({
  firstImage,
  secondImage,
  className,
  firstImageClassName,
  secondImageClassname,
  initialSliderPercentage = 50,
  slideMode = 'hover',
  showHandlebar = true,
  firstLabel = 'BEFORE',
  secondLabel = 'AFTER',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const video1Ref = useRef<HTMLVideoElement | null>(null);
  const video2Ref = useRef<HTMLVideoElement | null>(null);
  const [sliderPct, setSliderPct] = useState(initialSliderPercentage);
  const [isMuted, setIsMuted] = useState(true);
  const [waveFrame, setWaveFrame] = useState(0);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (isMuted) return;
    const interval = setInterval(() => {
      setWaveFrame((prev) => (prev === 0 ? 1 : 0));
    }, 400);
    return () => clearInterval(interval);
  }, [isMuted]);

  // Ensure videos are strictly paused and muted on unmount / media change
  useEffect(() => {
    return () => {
      if (video1Ref.current) {
        video1Ref.current.muted = true;
        video1Ref.current.pause();
      }
      if (video2Ref.current) {
        video2Ref.current.muted = true;
        video2Ref.current.pause();
      }
    };
  }, [firstImage, secondImage]);

  useEffect(() => {
    setSliderPct(initialSliderPercentage);
  }, [initialSliderPercentage]);

  const toggleSound = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => {
      const next = !prev;
      // Only the After video (firstImage / video1Ref) plays audio
      if (video1Ref.current) video1Ref.current.muted = next;
      if (video2Ref.current) video2Ref.current.muted = true;
      return next;
    });
  }, []);

  const getPctFromClientX = useCallback((clientX: number): number => {
    const el = containerRef.current;
    if (!el) return 50;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    return Math.max(2, Math.min(98, pct));
  }, []);

  // ── Hover mode ──────────────────────────────────────────────────────────────
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (slideMode !== 'hover') return;
    setSliderPct(getPctFromClientX(e.clientX));
  }, [slideMode, getPctFromClientX]);

  const handleMouseLeave = useCallback(() => {
    if (slideMode !== 'hover') return;
    setSliderPct(initialSliderPercentage);
  }, [slideMode, initialSliderPercentage]);

  // ── Drag mode ───────────────────────────────────────────────────────────────
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (slideMode !== 'drag') return;
    isDraggingRef.current = true;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    setSliderPct(getPctFromClientX(e.clientX));
  }, [slideMode, getPctFromClientX]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (slideMode !== 'drag' || !isDraggingRef.current) return;
    setSliderPct(getPctFromClientX(e.clientX));
  }, [slideMode, getPctFromClientX]);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-hidden select-none touch-none', className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label="Before and after comparison slider"
      role="slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPct)}
    >
      {/* ── First (After video/primary) — full width, underneath ── */}
      <div className="absolute inset-0">
        {firstImage ? (
          isVideoUrl(firstImage) ? (
            <video
              ref={video1Ref}
              src={firstImage}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              className={cn('absolute inset-0 w-full h-full object-cover', firstImageClassName)}
            />
          ) : (
            <img
              src={firstImage}
              alt={firstLabel}
              className={cn('absolute inset-0 w-full h-full object-cover', firstImageClassName)}
              draggable={false}
            />
          )
        ) : (
          <SlotPlaceholder label={firstLabel} />
        )}
      </div>

      {/* ── Second (Before video/reveal) — clipped from right, permanently muted ── */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
      >
        {secondImage ? (
          isVideoUrl(secondImage) ? (
            <video
              ref={video2Ref}
              src={secondImage}
              autoPlay
              muted={true}
              loop
              playsInline
              className={cn('absolute inset-0 w-full h-full object-cover', secondImageClassname)}
            />
          ) : (
            <img
              src={secondImage}
              alt={secondLabel}
              className={cn('absolute inset-0 w-full h-full object-cover', secondImageClassname)}
              draggable={false}
            />
          )
        ) : (
          <SlotPlaceholder label={secondLabel} />
        )}
      </div>

      {/* ── Sound Mute/Unmute Toggle with White Sketch Animated Icons & Glass Circle ── */}
      {(isVideoUrl(firstImage) || isVideoUrl(secondImage)) && (
        <button
          type="button"
          onClick={toggleSound}
          className="absolute bottom-4 right-4 z-30 w-12 h-12 md:w-13 md:h-13 p-2.5 rounded-full bg-black/70 hover:bg-[#DD0200] border border-white/25 backdrop-blur-md shadow-lg transition-all duration-200 cursor-pointer hover:scale-110 active:scale-95 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD0200] focus-visible:ring-offset-2 focus-visible:ring-offset-black group"
          aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
          title={isMuted ? 'Click to play audio' : 'Click to mute audio'}
        >
          {isMuted ? (
            <img
              src="/sketch/audio-muted.png"
              alt="Muted"
              className="w-full h-full object-contain drop-shadow-sm"
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Base Speaker + 1st Wave line (Always steady) */}
              <img
                src="/sketch/audio-wave-1.png"
                alt="Playing Audio"
                className="w-full h-full object-contain drop-shadow-sm"
              />
              {/* 2nd Wave Line (Only the outer line animates) */}
              <img
                src="/sketch/speaker-line2.png"
                alt=""
                className={[
                  "absolute inset-0 w-full h-full object-contain drop-shadow-sm transition-all duration-300",
                  waveFrame === 1 ? "opacity-100 scale-100" : "opacity-0 scale-95",
                ].join(" ")}
              />
            </div>
          )}
        </button>
      )}

      {/* ── Labels (rendered only if non-empty) ── */}
      {firstLabel && (
        <div
          className="absolute top-3 left-3 z-10 font-mono-code text-white/70"
          style={{ fontSize: '9px', letterSpacing: '0.2em', textShadow: '0 1px 3px rgba(0,0,0,0.6)' }}
          aria-hidden="true"
        >
          {firstLabel}
        </div>
      )}
      {secondLabel && (
        <div
          className="absolute top-3 right-3 z-10 font-mono-code text-white/70"
          style={{ fontSize: '9px', letterSpacing: '0.2em', textShadow: '0 1px 3px rgba(0,0,0,0.6)' }}
          aria-hidden="true"
        >
          {secondLabel}
        </div>
      )}

      {/* ── Handlebar ── */}
      {showHandlebar && <Handlebar pct={sliderPct} />}
    </div>
  );
};
