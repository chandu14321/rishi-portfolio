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

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { transitionPreview } from "../../lib/animations/projectsAnimations";
import { Iphone16Pro } from "../ui/iphone16-pro";
import { IphoneTextWrap } from "./IphoneTextWrap";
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
          className="font-mono-code uppercase text-[#DD0200] font-semibold"
          style={{ fontSize: "11.5px", letterSpacing: "0.18em" }}
        >
          {project.category}
        </p>
        <p
          className="font-extended text-white mt-1 font-bold"
          style={{ fontSize: "14px", letterSpacing: "-0.01em" }}
        >
          {project.title}
        </p>
      </div>
      {isActive && (
        <span
          className="inline-flex items-center gap-1 font-mono-code text-white/80 text-xs tracking-wider"
          aria-hidden="true"
        >
          CLICK TO EXPAND
          <img
            src="/sketch/arrow.png"
            alt=""
            className="w-3.5 h-3.5 invert object-contain"
          />
        </span>
      )}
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
  const [isHovered, setIsHovered] = useState(false);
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
      className="relative w-full h-full flex items-center justify-center overflow-visible cursor-pointer group select-none"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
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
      {/* Container holding the persistent iPhone 16 Pro mockup vertically centered */}
      <div className="relative flex items-center justify-center my-auto">
        {/* Top 3D Kinetic Typography Ring saying TAP TO VIEW on hover */}
        <IphoneTextWrap isVisible={isHovered} />

        {/* Persistent iPhone 16 Pro Chassis Frame — nicely sized & vertically centered */}
        <Iphone16Pro
          width={300}
          height={610}
          finish="black"
          showIsland={true}
          showStatusBar={true}
          shadow={true}
          glassReflection={true}
          hoverAnimation={true}
          screenRadius={44}
          islandWidth={105}
          islandHeight={30}
          className="max-h-[76vh] w-auto drop-shadow-2xl my-auto"
        >
          {/* Inner Screen Media: Stacked project slides with clean fitting */}
          <div className="relative w-full h-full rounded-[44px] overflow-hidden bg-black p-1.5 flex items-center justify-center">
            {projects.map((project, i) => (
              <div
                key={project.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="absolute inset-1.5 w-auto h-auto rounded-[38px] overflow-hidden"
                aria-hidden={i !== activeIndex}
              >
                {project.preview ? (
                  project.previewIsVideo ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      src={project.preview}
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover rounded-[38px]"
                    />
                  ) : (
                    <img
                      src={project.preview}
                      alt={project.title}
                      className="w-full h-full object-cover rounded-[38px]"
                      draggable={false}
                    />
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
        </Iphone16Pro>
      </div>
    </div>
  );
};
