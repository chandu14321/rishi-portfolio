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
                  'transition-all duration-300',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dd0200] focus-visible:ring-offset-2 focus-visible:ring-offset-black',
                  isActive ? 'opacity-100' : 'opacity-40 hover:opacity-75',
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
                      'shrink-0 transition-opacity duration-300',
                      isActive ? 'opacity-100' : 'opacity-0',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    <svg
                      className="arrow-animate"
                      width="96"
                      height="14"
                      viewBox="0 0 96 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0 7H94M94 7L86 1M94 7L86 13"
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
                    isActive ? 'max-h-8 mt-2.5 opacity-100' : 'max-h-0 mt-0 opacity-0',
                  ].join(' ')}
                >
                  <p
                    className="font-extended text-[#D9D9D9]/80 uppercase font-semibold"
                    style={{ fontSize: '11.5px', letterSpacing: '0.16em' }}
                  >
                    {project.category}&nbsp;&nbsp;·&nbsp;&nbsp;{project.year}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
