/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Projects section — the main orchestrator.
 *
 * State architecture:
 *
 *   activeIndex (state + ref)
 *     ├── Updated by ScrollTrigger.onUpdate via a ref-pattern callback (STABLE)
 *     └── Updated by hover (ProjectList) and by fullscreen navigation
 *
 *   ScrollTrigger is created ONCE in an empty-deps useEffect and never recreated.
 *   It calls onIndexChangeRef.current() which is always up-to-date via ref reassignment.
 *
 *   isFullscreenOpen (state)
 *     └── Triggers expansion animation in ProjectFullscreen
 *
 *   fullscreenStartIndex (state)
 *     └── Which project the fullscreen opened on
 *
 * Layout:
 *   Desktop: [Preview 60%] [List 40%] — side by side
 *   Mobile:  [Preview top, 55vw tall] [List below] — stacked
 *
 * Section exit: ScrollTrigger pinSpacing adds extra scroll space.
 * After pinned scroll is consumed, page scrolls naturally to the next
 * SectionMarquee and About section.
 */

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createProjectScrollTrigger, type OriginRect } from '../../lib/animations/projectsAnimations';
import { ProjectPreview } from './ProjectPreview';
import { ProjectList } from './ProjectList';
import { ProjectFullscreen } from './ProjectFullscreen';
import { PROJECTS } from './projectsData';

export const Projects: React.FC = () => {
  // ── Refs ────────────────────────────────────────────────────────────────
  const sectionRef = useRef<HTMLElement | null>(null);
  const previewContainerRef = useRef<HTMLDivElement | null>(null);

  // activeIndex ref mirrors state — used inside stable ScrollTrigger callback
  const activeIndexRef = useRef<number>(0);
  // fullscreenOpen ref mirrors state — prevents scroll from updating index while FS open
  const fullscreenOpenRef = useRef<boolean>(false);
  // stored rect for fullscreen expand/collapse
  const originRectRef = useRef<OriginRect | null>(null);
  // ScrollTrigger controller reference
  const stControllerRef = useRef<{ kill: () => void; scrollToIndex: (index: number) => void } | null>(null);

  // ── State ───────────────────────────────────────────────────────────────
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [fullscreenStartIndex, setFullscreenStartIndex] = useState(0);

  // ── Keep refs in sync ───────────────────────────────────────────────────
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    fullscreenOpenRef.current = isFullscreenOpen;
  }, [isFullscreenOpen]);

  // ── Stable scroll callback via ref pattern ──────────────────────────────
  //
  // ScrollTrigger always calls through this ref wrapper.
  // The ref is reassigned each render so it always has the latest values,
  // but the ScrollTrigger closure only ever captures the stable wrapper.
  // This prevents stale closures without ever recreating the ScrollTrigger.
  //
  const onScrollIndexRef = useRef((_index: number) => {});
  onScrollIndexRef.current = (index: number) => {
    // Do not update overview index while fullscreen is open
    if (fullscreenOpenRef.current) return;
    if (index === activeIndexRef.current) return;
    activeIndexRef.current = index;
    setActiveIndex(index);
  };

  // ── ScrollTrigger — created ONCE, never recreated ───────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const controller = createProjectScrollTrigger(
      section,
      PROJECTS.length,
      (index) => onScrollIndexRef.current(index),
    );
    stControllerRef.current = controller;

    return () => {
      controller.kill();
    };
  }, []); // ← empty deps intentional: stable, never recreated

  // ── Hover (desktop) ─────────────────────────────────────────────────────
  const handleHover = useCallback((index: number) => {
    if (fullscreenOpenRef.current) return;
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  // ── Open fullscreen ──────────────────────────────────────────────────────
  const handleOpenFullscreen = useCallback(() => {
    const container = previewContainerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    originRectRef.current = {
      top: rect.top,
      left: rect.left,
      right: rect.right,
      bottom: rect.bottom,
    };

    setFullscreenStartIndex(activeIndexRef.current);
    setIsFullscreenOpen(true);
  }, []);

  // ── Close fullscreen ─────────────────────────────────────────────────────
  //
  // Called by ProjectFullscreen AFTER its close animation completes.
  // Restores page scroll position to the current project's progress.
  //
  const handleCloseFullscreen = useCallback(() => {
    setIsFullscreenOpen(false);
    requestAnimationFrame(() => {
      stControllerRef.current?.scrollToIndex(activeIndexRef.current);
    });
  }, []);

  // ── Fullscreen project navigation syncs back to overview & scroll position ─
  const handleFullscreenIndexChange = useCallback((index: number) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
    stControllerRef.current?.scrollToIndex(index);
  }, []);

  // ── Select from list (syncs scroll + opens fullscreen) ───────────────────
  const handleListSelect = useCallback((index: number) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
    stControllerRef.current?.scrollToIndex(index);
    setTimeout(handleOpenFullscreen, 30);
  }, [handleOpenFullscreen]);

  return (
    <section
      id="projects-section"
      ref={sectionRef}
      className="relative w-full z-10 overflow-hidden text-white"
      style={{ minHeight: '100vh' }}
      aria-label="Projects"
    >
      {/* ── Background layer: black crumpled paper + inverted grid ── */}
      {/*    Same layering pattern as SectionMarquee and HeroGrid      */}
      <img
        src="/textures/black paper.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
      />
      <div className="absolute inset-0 bg-graph-grid-invert mix-blend-screen pointer-events-none z-0" />

      {/* ── Section inner — fills the viewport height (pinned by ScrollTrigger) ── */}
      <div className="relative z-10 flex flex-col md:flex-row items-stretch" style={{ height: '100vh' }}>

        {/* ── Left: Project Preview ─────────────────────────────────────────── */}
        <div
          className="relative flex-shrink-0 w-full md:w-[58%] xl:w-[60%]"
          style={{
            height: '55vw',
            maxHeight: '100vh',
            minHeight: '240px',
          }}
        >
          <div className="md:absolute md:inset-0 relative h-full px-5 md:px-0 md:pl-[76.8px] py-5 md:py-[51.2px]">
            <ProjectPreview
              projects={PROJECTS}
              activeIndex={activeIndex}
              containerRef={previewContainerRef}
              onClick={handleOpenFullscreen}
            />
          </div>
        </div>

        {/* ── Right: Project List ───────────────────────────────────────────── */}
        <div className="flex-1 flex flex-col justify-center overflow-hidden md:overflow-visible">
          <div className="px-5 md:px-10 xl:px-14 py-5 md:py-[51.2px]">
            <ProjectList
              projects={PROJECTS}
              activeIndex={activeIndex}
              onHover={handleHover}
              onSelect={handleListSelect}
            />
          </div>
        </div>

        {/* ── Active project counter (bottom-left) ──────────────────────────── */}
        <div
          className="absolute bottom-5 left-5 md:left-[76.8px] z-10 pointer-events-none"
          aria-hidden="true"
        >
          <span
            className="font-mono-code text-[10px] tracking-[0.18em]"
          >
            <span className="text-[#DD0200] font-semibold">{PROJECTS[activeIndex]?.id}</span>
            <span className="text-[#A99B9A]"> / {String(PROJECTS.length).padStart(2, '0')}</span>
          </span>
        </div>
      </div>

      {/* ── Fullscreen overlay — rendered via createPortal to document.body ── */}
      <ProjectFullscreen
        isOpen={isFullscreenOpen}
        projects={PROJECTS}
        startIndex={fullscreenStartIndex}
        originRect={originRectRef.current}
        onClose={handleCloseFullscreen}
        onIndexChange={handleFullscreenIndexChange}
      />
    </section>
  );
};
