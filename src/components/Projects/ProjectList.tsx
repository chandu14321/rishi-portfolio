/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Right column of the Projects section — dark theme.
 *
 * Hover behaviour:
 * - NO text size change (prevents layout shift)
 * - Inactive items: opacity-30
 * - Active/hovered item: opacity-100
 * - Active item shows a single animated →  arrow
 *
 * No project numbers shown.
 * Desktop hover activates; mobile touch is scroll-only.
 */

import React, { useEffect, useState } from 'react';
import type { Project } from './projectsData';

export interface ProjectListProps {
  projects: Project[];
  activeIndex: number;
  onHover: (index: number) => void;
  onSelect: (index: number) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  activeIndex,
  onHover,
  onSelect,
}) => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none) and (pointer: coarse)').matches);
  }, []);

  return (
    <div className="flex flex-col justify-center h-full px-6 md:px-0">
      {/* ── Section heading ── */}
      <div className="flex items-center gap-4 mb-8 md:mb-10">
        <span
          className="font-extended text-white/50 uppercase whitespace-nowrap"
          style={{ fontSize: '11px', letterSpacing: '0.25em' }}
        >
          My Projects
        </span>
        <div className="flex-1 h-px bg-white/15" />
      </div>

      {/* ── Project list ── */}
      <ol className="flex flex-col gap-0" role="list">
        {projects.map((project, index) => {
          const isActive = index === activeIndex;

          return (
            <li key={project.id}>
              <button
                className={[
                  'group w-full text-left py-5 md:py-6',
                  'border-b border-white/10 last:border-0',
                  'transition-opacity duration-300',
                  'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dd0200]',
                  isActive ? 'opacity-100' : 'opacity-30',
                ].join(' ')}
                onMouseEnter={() => {
                  if (!isTouch) onHover(index);
                }}
                onClick={() => onSelect(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(index);
                  }
                }}
                aria-label={`${project.title} — ${project.category}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <div className="flex items-center justify-between gap-4">
                  {/* Title — fixed size, no layout shift */}
                  <h3
                    className="font-display font-black uppercase text-white leading-tight"
                    style={{
                      fontSize: 'clamp(22px, 2.6vw, 38px)',
                      letterSpacing: '-0.07em',
                      fontStretch: '125%',
                    }}
                  >
                    {project.title}
                  </h3>

                  {/* Animated arrow — only on active item */}
                  <span
                    className={[
                      'flex-shrink-0 transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    <svg
                      className="arrow-animate"
                      width="28"
                      height="14"
                      viewBox="0 0 28 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0 7H26M26 7L20 1M26 7L20 13"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                {/* Category + year — visible only for active */}
                <div
                  className={[
                    'overflow-hidden transition-all duration-300',
                    isActive ? 'max-h-6 mt-2 opacity-100' : 'max-h-0 mt-0 opacity-0',
                  ].join(' ')}
                >
                  <p
                    className="font-extended text-white/40 uppercase"
                    style={{ fontSize: '10px', letterSpacing: '0.18em' }}
                  >
                    {project.category}&nbsp;&nbsp;·&nbsp;&nbsp;{project.year}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      {/* ── Scroll hint ── */}
      <p
        className="font-mono-code text-white/25 mt-8 hidden md:block"
        style={{ fontSize: '10px', letterSpacing: '0.15em' }}
        aria-hidden="true"
      >
        SCROLL TO NAVIGATE ↓
      </p>
    </div>
  );
};
