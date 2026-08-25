/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Left column of the Projects section.
 * Shows the active project's media (video or editorial placeholder).
 * Transitions between projects using a clip-path wipe (GSAP).
 *
 * Video management:
 * - Only the active video plays; all others are paused (performance).
 * - On index change, old preview wipes out, new preview wipes in.
 */

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { transitionPreview } from "../../lib/animations/projectsAnimations";
import type { Project } from "./projectsData";

// ─── Editorial Placeholder ───────────────────────────────────────────────────

interface PlaceholderProps {
  project: Project;
  isActive: boolean;
}

const ProjectPlaceholder: React.FC<PlaceholderProps> = ({
  project,
  isActive,
}) => (
  <div
    className="absolute inset-0 select-none overflow-hidden"
    style={{ background: "transparent" }}
  >
    {/* Black paper texture + inverted grid — continues the section bg */}
    <img
      src="/textures/black paper.png"
      alt=""
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
    />
    <div className="absolute inset-0 bg-graph-grid-invert mix-blend-screen pointer-events-none" />

    {/* Water k number */}
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
      <span
        className="font-display font-black leading-none text-white pointer-events-none"
        style={{
          fontSize: "clamp(100px, 22vw, 280px)",
          letterSpacing: "-0.085em",
          fontStretch: "125%",
          opacity: 0.06,
        }}
        aria-hidden="true"
      >
        {project.id}
      </span>
    </div>

    {/* Bottom meta strip */}
    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between z-10">
      <div>
        <p
          className="font-mono-code uppercase text-white/40"
          style={{ fontSize: "10px", letterSpacing: "0.18em" }}
        >
          {project.category}
        </p>
        <p
          className="font-extended text-white mt-1"
          style={{ fontSize: "13px", letterSpacing: "-0.01em" }}
        >
          {project.title}
        </p>
      </div>
      <span
        className="font-mono-code text-white/40"
        style={{ fontSize: "10px", letterSpacing: "0.12em" }}
        aria-hidden="true"
      >
        {isActive ? "CLICK TO EXPAND →" : ""}
      </span>
    </div>
  </div>
);

// ─── Component ───────────────────────────────────────────────────────────────

export interface ProjectPreviewProps {
  projects: Project[];
  activeIndex: number;
  /** Ref forwarded from parent (used by Projects.tsx to read getBoundingClientRect) */
  containerRef: React.RefObject<HTMLDivElement | null>;
  onClick: () => void;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  projects,
  activeIndex,
  containerRef,
  onClick,
}) => {
  const prevIndexRef = useRef<number>(activeIndex);
  const itemRefs = useRef<(HTMLDivElement | null)[]>(
    new Array(projects.length).fill(null),
  );
  const videoRefs = useRef<(HTMLVideoElement | null)[]>(
    new Array(projects.length).fill(null),
  );

  // ── Initialise clip-paths synchronously before first paint ──────────────
  useLayoutEffect(() => {
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, {
        clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
        zIndex: i === 0 ? 10 : 1,
      });
    });
  }, []);

  // ── Transition on activeIndex change ────────────────────────────────────
  useEffect(() => {
    const prev = prevIndexRef.current;
    if (prev === activeIndex) return;

    const incoming = itemRefs.current[activeIndex];
    const outgoing = itemRefs.current[prev];

    if (!incoming) return;

    const direction = activeIndex > prev ? "forward" : "backward";
    prevIndexRef.current = activeIndex;

    transitionPreview(incoming, outgoing, direction);
  }, [activeIndex]);

  // ── Video play / pause management ───────────────────────────────────────
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === activeIndex) {
        video.play().catch(() => {
          // Autoplay may be blocked — silently ignore
        });
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden cursor-pointer"
      onClick={onClick}
      role="button"
      aria-label="Expand project to fullscreen"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* All project previews — stacked, clip-path controlled */}
      {projects.map((project, i) => (
        <div
          key={project.id}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          className="absolute inset-0 flex items-center justify-center"
          aria-hidden={i !== activeIndex}
        >
          {project.preview ? (
            project.previewIsVideo ? (
              <div className="relative h-full max-h-full aspect-[9/16] rounded-xl overflow-hidden shadow-xl border border-white/10">
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  src={project.preview}
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="relative h-full max-h-full aspect-[9/16] rounded-xl overflow-hidden shadow-xl border border-white/10">
                <img
                  src={project.preview}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>
            )
          ) : (
            <ProjectPlaceholder
              project={project}
              isActive={i === activeIndex}
            />
          )}
        </div>
      ))}
    </div>
  );
};
