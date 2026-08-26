/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Fullscreen project viewer.
 *
 * Rendered via ReactDOM.createPortal to document.body so that position:fixed
 * works correctly even when the parent Projects section is pinned by
 * ScrollTrigger.
 *
 * Open/close animation:
 *   - Expands from the exact preview element bounds (clip-path inset).
 *   - Collapses back to those exact bounds on close.
 *
 * Next / Previous transition:
 *   - Codrops ShapesSlideshow-inspired overlapping slide choreography.
 *   - Current slide contracts clip-path & exits with parallax.
 *   - Upcoming slide enters simultaneously with opposing parallax & expanding aperture.
 *   - Text exits & enters with subtle stagger.
 *
 * Navigation:
 *   - Previous from project 01 → closes fullscreen.
 *   - Next on last project → closes fullscreen (EXIT).
 *   - Escape key → closes fullscreen.
 *   - ArrowRight / ArrowLeft → Next / Previous.
 *   - Navigation is strictly locked while a transition is running.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  expandToFullscreen,
  collapseFromFullscreen,
  runDiamondSlideTransition,
  type OriginRect,
} from "../../lib/animations/projectsAnimations";
import { Compare } from "../ui/compare";
import { KineticTextReveal } from "../ui/kinetic-text-reveal";
import type { Project } from "./projectsData";

// ─── Types ───────────────────────────────────────────────────────────────────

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

// ─── Single Slide View ────────────────────────────────────────────────────────

interface ProjectSlideProps {
  project: Project;
  slideWrapperRef: (el: HTMLDivElement | null) => void;
  infoRef: (el: HTMLDivElement | null) => void;
}

const ProjectSlide: React.FC<ProjectSlideProps> = ({
  project,
  slideWrapperRef,
  infoRef,
}) => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* ── Left panel: Media wrapper (expanded stage width, controls diamond clipPath & diagonal travel) ── */}
      <div
        ref={slideWrapperRef}
        className="absolute inset-0 md:right-[32%] overflow-hidden pointer-events-auto p-4 md:p-6 flex items-center justify-center"
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
      >
        {/* Inner media — Instagram Reel 9:16 aspect ratio container (wider & taller) */}
        <div className="slide-media relative flex items-center justify-center h-full max-h-[90vh] aspect-[9/16] rounded-2xl overflow-visible shadow-2xl border border-white/15 bg-black/40">
          <Compare
            firstImage={project.after ?? undefined}
            secondImage={project.before ?? undefined}
            className="w-full h-full rounded-2xl"
            firstImageClassName="object-cover"
            secondImageClassname="object-cover"
            slideMode="hover"
            firstLabel=""
            secondLabel=""
          />
        </div>
      </div>

      {/* ── Right info panel (expanded width, shifted closer to video) ── */}
      <div
        ref={infoRef}
        className="absolute inset-y-0 right-0 w-full md:w-[40%] max-w-[640px] flex flex-col justify-end md:justify-center px-6 md:pl-4 md:pr-14 pb-20 md:pb-0 pointer-events-auto z-10"
      >
        <div className="stagger-item flex items-center gap-3.5 mb-3">
          <p className="font-extended text-[#DD0200] uppercase font-semibold text-xs md:text-sm tracking-[0.18em]">
            {project.category}
          </p>
          {project.instagramUrl && (
            <a
              href={project.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center transition-transform duration-200 hover:scale-125 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:scale-110"
              title="View on Instagram"
              aria-label="View project on Instagram"
            >
              <img
                src="/sketch/link.png"
                alt="Instagram Link"
                className="w-9 h-9 md:w-10 md:h-10 invert object-contain shrink-0 group-hover:rotate-12 transition-transform drop-shadow-md"
              />
              <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 text-white text-[10px] font-mono-code px-2 py-0.5 rounded border border-white/15 whitespace-nowrap shadow-lg z-30">
                Instagram
              </span>
            </a>
          )}
        </div>

        <h2
          className="stagger-item font-display font-black text-[#D9D9D9] uppercase leading-tight mb-5"
          style={{
            fontSize: "clamp(28px, 3.6vw, 54px)",
            letterSpacing: "-0.075em",
            fontStretch: "125%",
          }}
        >
          {project.title}
        </h2>

        <p
          className="stagger-item font-sans text-[#D9D9D9]/80 leading-relaxed mb-6 max-w-[480px] text-sm md:text-base font-normal"
        >
          {project.description}
        </p>

        {project.tools && project.tools.length > 0 && (
          <div className="stagger-item flex flex-wrap items-center gap-4 mb-6 max-w-[480px]">
            {project.tools.map((tool) => {
              const lower = tool.toLowerCase();

              let iconSrc: string | null = null;
              if (lower.includes("illustrator") || lower === "ai") iconSrc = "/sketch/ai.png";
              else if (lower.includes("lightroom") || lower === "lr") iconSrc = "/sketch/lr.png";
              else if (lower.includes("indesign") || lower === "id") iconSrc = "/sketch/id.png";
              else if (lower.includes("photoshop") || lower === "ps") iconSrc = "/sketch/ps.png";
              else if (lower.includes("premiere") || lower === "pr") iconSrc = "/sketch/pr.png";
              else if (lower.includes("after effects") || lower === "ae") iconSrc = "/sketch/ae.png";

              if (iconSrc) {
                return (
                  <div
                    key={tool}
                    className="group relative cursor-default"
                    title={tool}
                  >
                    <img
                      src={iconSrc}
                      alt={tool}
                      className="w-18 h-18 md:w-20 md:h-20 object-contain filter invert transition-transform duration-200 hover:scale-120 active:scale-95 drop-shadow-md"
                    />
                    <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 text-white text-xs font-mono-code px-2 py-0.5 rounded border border-white/15 whitespace-nowrap shadow-lg z-30">
                      {tool}
                    </span>
                  </div>
                );
              }

              // Fallback clean text badge
              return (
                <div
                  key={tool}
                  className="font-mono-code text-sm font-semibold text-white/90 transition-transform duration-200 hover:scale-110 active:scale-95 cursor-default"
                >
                  {tool}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Main Component ──────────────────────────────────────────────────────────

export const ProjectFullscreen: React.FC<ProjectFullscreenProps> = ({
  isOpen,
  projects,
  startIndex,
  originRect,
  onClose,
  onIndexChange,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  // Active project index
  const [fsIndex, setFsIndex] = useState(startIndex);
  // Slot state: slotA and slotB hold the project data for each slot
  const [slotA, setSlotA] = useState<Project | null>(
    projects[startIndex] ?? null,
  );
  const [slotB, setSlotB] = useState<Project | null>(null);
  const [activeSlot, setActiveSlot] = useState<"A" | "B">("A");

  // Animation lock
  const [isTransitioning, setIsTransitioning] = useState(false);
  // Expansion state
  const [isExpanded, setIsExpanded] = useState(false);
  const isClosingRef = useRef(false);

  // Slide element references for Slot A and Slot B
  const wrapperRefA = useRef<HTMLDivElement | null>(null);
  const wrapperRefB = useRef<HTMLDivElement | null>(null);
  const infoRefA = useRef<HTMLDivElement | null>(null);
  const infoRefB = useRef<HTMLDivElement | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);

  // ── Sync fsIndex & slots on fresh open ───────────────────────────────────
  useEffect(() => {
    setFsIndex(startIndex);
    setSlotA(projects[startIndex] ?? null);
    setSlotB(null);
    setActiveSlot("A");
    setIsExpanded(false);
    isClosingRef.current = false;
  }, [startIndex, isOpen, projects]);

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

  // ── Instant Audio Cutoff Helper ──────────────────────────────────────────
  const silenceAllVideos = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const videos = overlay.querySelectorAll<HTMLVideoElement>("video");
    videos.forEach((v) => {
      v.muted = true;
      v.pause();
    });
  }, []);

  // ── Scroll lock & audio silence on unmount / close ────────────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
      silenceAllVideos();
    };
  }, [isOpen, silenceAllVideos]);

  // ── Close ─────────────────────────────────────────────────────────────────
  const handleClose = useCallback(() => {
    silenceAllVideos();
    const overlay = overlayRef.current;
    if (isClosingRef.current || isTransitioning) return;
    isClosingRef.current = true;

    if (!overlay || !originRect) {
      onClose();
      return;
    }

    setIsExpanded(false);
    collapseFromFullscreen(overlay, originRect, () => {
      silenceAllVideos();
      onClose();
    });
  }, [originRect, onClose, isTransitioning, silenceAllVideos]);

  // ── Seamless Slot-Based Diamond Transition ────────────────────────────────
  const startTransition = useCallback(
    (targetIndex: number, direction: "next" | "prev") => {
      if (isTransitioning) return;
      // Immediately stop all sound the microsecond the transition is triggered
      silenceAllVideos();

      const targetProject = projects[targetIndex];
      if (!targetProject) return;

      setIsTransitioning(true);
      if (activeTimelineRef.current) activeTimelineRef.current.kill();

      if (activeSlot === "A") {
        // Mount incoming into Slot B
        setSlotB(targetProject);
        requestAnimationFrame(() => {
          const currentWrapper = wrapperRefA.current;
          const upcomingWrapper = wrapperRefB.current;
          const currentInfo = infoRefA.current;
          const upcomingInfo = infoRefB.current;

          if (!currentWrapper || !upcomingWrapper) {
            setFsIndex(targetIndex);
            setActiveSlot("B");
            setSlotA(null);
            setIsTransitioning(false);
            return;
          }

          activeTimelineRef.current = runDiamondSlideTransition(
            currentWrapper,
            upcomingWrapper,
            currentInfo,
            upcomingInfo,
            direction,
            () => {
              onIndexChange(targetIndex);
            },
            () => {
              setFsIndex(targetIndex);
              setActiveSlot("B");
              setSlotA(null);
              setIsTransitioning(false);
            },
          );
        });
      } else {
        // Mount incoming into Slot A
        setSlotA(targetProject);
        requestAnimationFrame(() => {
          const currentWrapper = wrapperRefB.current;
          const upcomingWrapper = wrapperRefA.current;
          const currentInfo = infoRefB.current;
          const upcomingInfo = infoRefA.current;

          if (!currentWrapper || !upcomingWrapper) {
            setFsIndex(targetIndex);
            setActiveSlot("A");
            setSlotB(null);
            setIsTransitioning(false);
            return;
          }

          activeTimelineRef.current = runDiamondSlideTransition(
            currentWrapper,
            upcomingWrapper,
            currentInfo,
            upcomingInfo,
            direction,
            () => {
              onIndexChange(targetIndex);
            },
            () => {
              setFsIndex(targetIndex);
              setActiveSlot("A");
              setSlotB(null);
              setIsTransitioning(false);
            },
          );
        });
      }
    },
    [activeSlot, isTransitioning, projects, onIndexChange],
  );

  // ── Next Project ──────────────────────────────────────────────────────────
  const handleNext = useCallback(() => {
    if (isTransitioning || fsIndex >= projects.length - 1) return;
    startTransition(fsIndex + 1, "next");
  }, [fsIndex, isTransitioning, projects.length, startTransition]);

  // ── Previous Project ──────────────────────────────────────────────────────
  const handlePrev = useCallback(() => {
    if (isTransitioning || fsIndex === 0) return;
    startTransition(fsIndex - 1, "prev");
  }, [fsIndex, isTransitioning, startTransition]);

  // ── Keyboard Navigation ───────────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      else if (e.key === "ArrowRight" || e.key === "ArrowDown") handleNext();
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") handlePrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose, handleNext, handlePrev]);

  // Clean up animation on unmount
  useEffect(() => {
    return () => {
      activeTimelineRef.current?.kill();
    };
  }, []);

  const currentProject =
    projects[fsIndex] ?? (activeSlot === "A" ? slotA : slotB);

  // ── Portal ────────────────────────────────────────────────────────────────
  return createPortal(
    <div
      ref={overlayRef}
      className="fixed inset-0 bg-[#1A0706] overflow-hidden select-none"
      style={{ zIndex: 46, visibility: "hidden" }}
      role="dialog"
      aria-modal="true"
      aria-label={`Fullscreen view: ${currentProject?.title ?? ""}`}
    >
      {/* ── Background: black crumpled paper + inverted grid ── */}
      <img
        src="/textures/black paper.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-graph-grid-invert mix-blend-screen pointer-events-none" />

      {/* ── Overlapping Slides in Slot A and Slot B ── */}
      <div
        className={[
          "absolute inset-0 transition-opacity duration-300",
          isExpanded ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        {/* Slot A */}
        {slotA && (
          <ProjectSlide
            key={slotA.id}
            project={slotA}
            slideWrapperRef={(el) => {
              wrapperRefA.current = el;
            }}
            infoRef={(el) => {
              infoRefA.current = el;
            }}
          />
        )}

        {/* Slot B */}
        {slotB && (
          <ProjectSlide
            key={slotB.id}
            project={slotB}
            slideWrapperRef={(el) => {
              wrapperRefB.current = el;
            }}
            infoRef={(el) => {
              infoRefB.current = el;
            }}
          />
        )}
      </div>

      {/* ── Bottom Controls Bar (Navigation + ESC) ── */}
      <div
        className={[
          "absolute bottom-8 right-8 md:right-12 z-30 flex items-center gap-6 md:gap-8",
          "transition-opacity duration-300",
          isExpanded ? "opacity-100" : "opacity-0 pointer-events-none",
        ].join(" ")}
      >
        {/* Previous Button — clean large curved left sketch arrow */}
        {fsIndex > 0 && (
          <button
            onClick={handlePrev}
            disabled={isTransitioning}
            className={[
              "group relative flex items-center justify-center bg-transparent border-none p-1 cursor-pointer",
              "transition-transform duration-200 hover:scale-125 active:scale-95 focus-visible:outline-none focus-visible:scale-110",
              isTransitioning ? "opacity-30 cursor-not-allowed pointer-events-none" : "",
            ].join(" ")}
            aria-label="Previous project"
            title="Previous project"
          >
            <img
              src="/sketch/prev.png"
              alt="Previous"
              className="w-14 h-14 md:w-18 md:h-18 object-contain filter invert drop-shadow-md"
            />
          </button>
        )}

        {/* Next Button — clean large curved right sketch arrow */}
        {fsIndex < projects.length - 1 && (
          <button
            onClick={handleNext}
            disabled={isTransitioning}
            className={[
              "group relative flex items-center justify-center bg-transparent border-none p-1 cursor-pointer",
              "transition-transform duration-200 hover:scale-125 active:scale-95 focus-visible:outline-none focus-visible:scale-110",
              isTransitioning ? "opacity-30 cursor-not-allowed pointer-events-none" : "",
            ].join(" ")}
            aria-label="Next project"
            title="Next project"
          >
            <img
              src="/sketch/next.png"
              alt="Next"
              className="w-14 h-14 md:w-18 md:h-18 object-contain filter invert drop-shadow-md"
            />
          </button>
        )}

        {/* Single Designated Exit / Escape Button — Sketched X Icon */}
        <button
          onClick={handleClose}
          disabled={isTransitioning}
          className={[
            "group relative flex items-center justify-center bg-transparent border-none p-1 cursor-pointer ml-2",
            "transition-transform duration-200 hover:scale-125 hover:rotate-90 active:scale-95 focus-visible:outline-none focus-visible:scale-110",
            isTransitioning ? "opacity-30 cursor-not-allowed pointer-events-none" : "",
          ].join(" ")}
          aria-label="Close fullscreen (ESC)"
          title="Close (ESC)"
        >
          <img
            src="/sketch/esc.png"
            alt="Close"
            className="w-12 h-12 md:w-16 md:h-16 object-contain filter invert drop-shadow-md"
          />
        </button>
      </div>

      {/* ── Top-Left Counter badge ── */}
      <div
        className={[
          "absolute top-6 left-6 md:left-10 z-20 transition-opacity duration-300 pointer-events-none",
          isExpanded ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        <span className="font-mono-code text-xs tracking-[0.2em] bg-black/40 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
          <span className="text-[#DD0200] font-bold">
            {currentProject?.id}
          </span>
          <span className="text-white/60">
            {" "}
            / {String(projects.length).padStart(2, "0")}
          </span>
        </span>
      </div>
    </div>,
    document.body,
  );
};
