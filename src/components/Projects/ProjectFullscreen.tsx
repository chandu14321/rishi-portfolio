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
        <p
          className="stagger-item font-extended text-[#DD0200] uppercase mb-3 font-semibold"
          style={{ fontSize: "11px", letterSpacing: "0.18em" }}
        >
          {project.category}
        </p>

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
          className="stagger-item font-sans text-[#A99B9A] leading-[1.7] mb-6 max-w-[480px]"
          style={{ fontSize: "14.5px" }}
        >
          {project.description}
        </p>

        {project.tools && project.tools.length > 0 && (
          <div className="stagger-item flex flex-wrap gap-2 mb-6 max-w-[480px]">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="font-mono-code text-[#D9D9D9] bg-[#55100D]/30 border border-[rgba(217,217,217,0.12)] px-2 py-1"
                style={{ fontSize: "9px", letterSpacing: "0.12em" }}
              >
                {tool}
              </span>
            ))}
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

  // ── Scroll lock ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ── Close ─────────────────────────────────────────────────────────────────
  const handleClose = useCallback(() => {
    const overlay = overlayRef.current;
    if (isClosingRef.current || isTransitioning) return;
    isClosingRef.current = true;

    if (!overlay || !originRect) {
      onClose();
      return;
    }

    setIsExpanded(false);
    collapseFromFullscreen(overlay, originRect, () => {
      onClose();
    });
  }, [originRect, onClose, isTransitioning]);

  // ── Seamless Slot-Based Diamond Transition ────────────────────────────────
  const startTransition = useCallback(
    (targetIndex: number, direction: "next" | "prev") => {
      if (isTransitioning) return;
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
          "absolute bottom-6 right-6 md:right-10 z-30 flex items-center gap-4",
          "transition-opacity duration-300",
          isExpanded ? "opacity-100" : "opacity-0 pointer-events-none",
        ].join(" ")}
      >
        {/* Previous Button — rendered only when not on project 01 */}
        {fsIndex > 0 && (
          <button
            onClick={handlePrev}
            disabled={isTransitioning}
            className={[
              "font-extended text-[#D9D9D9] uppercase border border-[rgba(217,217,217,0.12)] px-4 py-2 bg-[#55100D]/70 backdrop-blur-md",
              "transition-all duration-200",
              isTransitioning
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-[#DD0200] hover:border-[#DD0200] active:bg-[#990000]",
            ].join(" ")}
            style={{ fontSize: "11px", letterSpacing: "0.12em" }}
            aria-label="Previous project"
          >
            ← PREV
          </button>
        )}

        {/* Next Button — rendered only when not on the last project */}
        {fsIndex < projects.length - 1 && (
          <button
            onClick={handleNext}
            disabled={isTransitioning}
            className={[
              "font-extended text-[#D9D9D9] uppercase border border-[rgba(217,217,217,0.12)] px-4 py-2 bg-[#55100D]/70 backdrop-blur-md",
              "transition-all duration-200",
              isTransitioning
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-[#DD0200] hover:border-[#DD0200] active:bg-[#990000]",
            ].join(" ")}
            style={{ fontSize: "11px", letterSpacing: "0.12em" }}
            aria-label="Next project"
          >
            NEXT →
          </button>
        )}

        {/* Single Designated Exit Button */}
        <button
          onClick={handleClose}
          disabled={isTransitioning}
          className={[
            "font-mono-code text-[#D9D9D9] border border-[rgba(217,217,217,0.12)] px-3 py-2 bg-[#55100D]/70 backdrop-blur-md",
            "transition-all duration-200 hover:bg-[#DD0200] hover:border-[#DD0200] active:bg-[#990000]",
            isTransitioning ? "opacity-30 cursor-not-allowed" : "",
          ].join(" ")}
          style={{ fontSize: "10px", letterSpacing: "0.15em" }}
          aria-label="Close fullscreen"
        >
          ✕ ESC
        </button>
      </div>

      {/* ── Top-Left Counter badge ── */}
      <div
        className={[
          "absolute top-6 left-6 md:left-10 z-20 transition-opacity duration-300 pointer-events-none",
          isExpanded ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        <span className="font-mono-code text-[10px] tracking-[0.2em]">
          <span className="text-[#DD0200] font-semibold">
            {currentProject?.id}
          </span>
          <span className="text-[#A99B9A]">
            {" "}
            / {String(projects.length).padStart(2, "0")}
          </span>
        </span>
      </div>
    </div>,
    document.body,
  );
};
