/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Fullscreen project viewer.
 *
 * Rendered via ReactDOM.createPortal to document.body so that position:fixed
 * works correctly even when the parent Projects section is pinned by
 * ScrollTrigger (which internally adds transforms / fixed containers that
 * would otherwise break fixed positioning in children).
 *
 * Open/close animation:
 *   - Expands from the exact preview element bounds (clip-path inset).
 *   - Collapses back to those exact bounds on close.
 *
 * Next / Previous transition:
 *   - A large diamond shape (from the site's existing glyph vocabulary) scales
 *     up from the centre to cover the entire screen (inspired by Codrops
 *     ShapesSlideshow concept).
 *   - At midpoint the project data changes.
 *   - The shape scales back down, revealing the new project.
 *
 * Previous from project 01 → closes fullscreen (no invalid navigation).
 * Escape key → closes fullscreen.
 */

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
  expandToFullscreen,
  collapseFromFullscreen,
  runShapeTransition,
  type OriginRect,
} from '../../lib/animations/projectsAnimations';
import { Compare } from '../ui/compare';
import type { Project } from './projectsData';

// ─── (Diamond shape is rendered via CSS clipPath on the transition div below) ─


// ─── Component ────────────────────────────────────────────────────────────────

export interface ProjectFullscreenProps {
  isOpen: boolean;
  projects: Project[];
  /** Which project index the fullscreen opened on */
  startIndex: number;
  /** Viewport-relative rect of the preview element at the moment of opening */
  originRect: OriginRect | null;
  /** Called after the close animation completes */
  onClose: () => void;
  /** Called when the fullscreen navigates to a different project (syncs overview) */
  onIndexChange: (index: number) => void;
}

export const ProjectFullscreen: React.FC<ProjectFullscreenProps> = ({
  isOpen,
  projects,
  startIndex,
  originRect,
  onClose,
  onIndexChange,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  // Internal index — independent from the overview's activeIndex while navigating
  const [fsIndex, setFsIndex] = useState(startIndex);
  // Block UI during shape transition
  const [isTransitioning, setIsTransitioning] = useState(false);
  // Whether the fullscreen expansion is complete (hides overlay content during open animation)
  const [isExpanded, setIsExpanded] = useState(false);

  // Diamond shape container ref
  const shapeRef = useRef<HTMLDivElement | null>(null);

  // Track whether we're currently closing (to prevent double-close)
  const isClosingRef = useRef(false);

  // ── Sync fsIndex when startIndex prop changes (new open) ─────────────────
  useEffect(() => {
    setFsIndex(startIndex);
    setIsExpanded(false);
    isClosingRef.current = false;
  }, [startIndex, isOpen]);

  // ── Expansion animation when isOpen becomes true ──────────────────────────
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay || !originRect) return;

    if (isOpen) {
      expandToFullscreen(overlay, originRect, () => {
        setIsExpanded(true);
      });
    }
  }, [isOpen, originRect]);

  // ── Scroll lock ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);



  // ── Close ─────────────────────────────────────────────────────────────────
  const handleClose = useCallback(() => {
    const overlay = overlayRef.current;
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (!overlay || !originRect) {
      onClose();
      return;
    }

    setIsExpanded(false);
    collapseFromFullscreen(overlay, originRect, () => {
      onClose();
    });
  }, [originRect, onClose]);

  // ── Shape transition shared logic ─────────────────────────────────────────
  const runTransition = useCallback(
    (nextIndex: number) => {
      const shape = shapeRef.current;
      if (!shape || isTransitioning) return;

      setIsTransitioning(true);

      runShapeTransition(
        shape,
        () => {
          // Midpoint — swap project
          setFsIndex(nextIndex);
          onIndexChange(nextIndex);
        },
        () => {
          setIsTransitioning(false);
        },
      );
    },
    [isTransitioning, onIndexChange],
  );

  // ── Next Project (or close if already last) ───────────────────────────────
  const handleNext = useCallback(() => {
    if (isTransitioning) return;
    if (fsIndex >= projects.length - 1) {
      // At the last project — exit fullscreen, return to overview
      handleClose();
      return;
    }
    runTransition(fsIndex + 1);
  }, [fsIndex, isTransitioning, projects.length, runTransition, handleClose]);

  // ── Previous Project ──────────────────────────────────────────────────────
  const handlePrev = useCallback(() => {
    if (isTransitioning) return;
    if (fsIndex === 0) {
      // Already at first project — close fullscreen
      handleClose();
      return;
    }
    runTransition(fsIndex - 1);
  }, [fsIndex, isTransitioning, handleClose, runTransition]);

  // ── Keyboard: Escape closes, arrows navigate ──────────────────────────────
  // Placed AFTER handler declarations to avoid temporal dead zone.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') handleNext();
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') handlePrev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose, handleNext, handlePrev]);

  const currentProject = projects[fsIndex];

  // ── Portal ────────────────────────────────────────────────────────────────
  return createPortal(
    <>
      {/* ═══ Main Fullscreen Overlay ═══════════════════════════════════════ */}
      <div
        ref={overlayRef}
        className="fixed inset-0 overflow-hidden"
        style={{ zIndex: 46, visibility: 'hidden' }}
        role="dialog"
        aria-modal="true"
        aria-label={`Fullscreen view: ${currentProject?.title ?? ''}`}
      >
        {/* ── Background: black paper + inverted grid ── */}
        <img
          src="/textures/black paper.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-graph-grid-invert mix-blend-screen pointer-events-none" />

        {/* ── Left panel: Compare (before / after) ── */}
        <div className="absolute inset-0 md:right-[38%]">
          {currentProject && (
            <Compare
              firstImage={currentProject.before ?? undefined}
              secondImage={currentProject.after ?? undefined}
              className="w-full h-full"
              firstImageClassName="object-cover"
              secondImageClassname="object-cover"
              slideMode="hover"
              firstLabel="BEFORE"
              secondLabel="AFTER"
            />
          )}
        </div>

        {/* ── Right info panel ── */}
        <div
          className={[
            'absolute inset-y-0 right-0 w-full md:w-[38%]',
            'flex flex-col justify-end md:justify-center',
            'px-7 md:px-10 pb-10 md:pb-0',
            'transition-opacity duration-300',
            isExpanded ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        >
          {/* Category */}
          <p
            className="font-extended text-[#dd0200] uppercase mb-3"
            style={{ fontSize: '11px', letterSpacing: '0.18em' }}
          >
            {currentProject?.category}
          </p>

          {/* Title */}
          <h2
            className="font-display font-black text-white uppercase leading-tight mb-5"
            style={{
              fontSize: 'clamp(26px, 3.2vw, 50px)',
              letterSpacing: '-0.075em',
              fontStretch: '125%',
            }}
          >
            {currentProject?.title}
          </h2>

          {/* Description */}
          <p className="font-sans text-white/65 leading-[1.65] mb-6" style={{ fontSize: '14px' }}>
            {currentProject?.description}
          </p>

          {/* Tools */}
          {currentProject && currentProject.tools.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {currentProject.tools.map((tool) => (
                <span
                  key={tool}
                  className="font-mono-code text-white/60 border border-white/15 px-2 py-1"
                  style={{ fontSize: '9px', letterSpacing: '0.12em' }}
                >
                  {tool}
                </span>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              disabled={isTransitioning}
              className={[
                'font-extended text-white uppercase border border-white/20 px-4 py-2',
                'transition-opacity duration-200',
                isTransitioning ? 'opacity-30 cursor-not-allowed' : 'hover:border-white hover:opacity-80',
              ].join(' ')}
              style={{ fontSize: '11px', letterSpacing: '0.12em' }}
              aria-label={fsIndex === 0 ? 'Close fullscreen' : 'Previous project'}
            >
              {fsIndex === 0 ? '← CLOSE' : '← PREV'}
            </button>

            {/* NEXT — always clickable; on last project it closes fullscreen */}
            <button
              onClick={handleNext}
              disabled={isTransitioning}
              className={[
                'font-extended text-white uppercase border border-white/20 px-4 py-2',
                'transition-opacity duration-200',
                isTransitioning ? 'opacity-30 cursor-not-allowed' : 'hover:border-white hover:opacity-80',
              ].join(' ')}
              style={{ fontSize: '11px', letterSpacing: '0.12em' }}
              aria-label={fsIndex >= projects.length - 1 ? 'Close fullscreen' : 'Next project'}
            >
              {fsIndex >= projects.length - 1 ? 'EXIT →' : 'NEXT →'}
            </button>
          </div>
        </div>

        {/* ── Close button ── */}
        <button
          onClick={handleClose}
          className={[
            'absolute top-5 right-5 z-10',
            'font-mono-code text-white border border-white/20 px-3 py-2',
            'transition-all duration-200 hover:border-white',
            isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none',
          ].join(' ')}
          style={{ fontSize: '10px', letterSpacing: '0.15em' }}
          aria-label="Close fullscreen"
        >
          ✕ ESC
        </button>

        {/* ── Counter badge ── */}
        <div
          className={[
            'absolute top-5 left-5 z-10 transition-opacity duration-300',
            isExpanded ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        >
          <span
            className="font-mono-code text-white/35"
            style={{ fontSize: '10px', letterSpacing: '0.18em' }}
          >
            {currentProject?.id} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* ═══ Shape Transition Overlay (Diamond) ════════════════════════════ */}
      {/*
       * Rendered above the fullscreen overlay (z-[47]) so it covers everything.
       * display:none by default — GSAP sets display:flex before the transition.
       * The diamond div is 200vmax so it covers any viewport at scale:1.
       */}
      <div
        ref={shapeRef}
        className="fixed inset-0 items-center justify-center pointer-events-none"
        style={{
          zIndex: 47,
          display: 'none',
        }}
        aria-hidden="true"
      >
        <div
          style={{
            width: '200vmax',
            height: '200vmax',
            flexShrink: 0,
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
            background: '#0B0B0B',
          }}
        />
      </div>
    </>,
    document.body,
  );
};
