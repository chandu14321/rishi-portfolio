/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Project data for the Projects section.
 *
 * HOW TO ADD REAL ASSETS:
 *   1. Drop your video files into public/projects/
 *   2. Update preview, before, after fields below:
 *      preview: '/projects/project-01-preview.mp4'
 *      before:  '/projects/project-01-before.mp4'
 *      after:   '/projects/project-01-after.mp4'
 *   3. Set before/afterIsVideo: true if they are videos, false for images
 *
 * All null values will render an editorial placeholder panel.
 */

export interface Project {
  /** Two-digit display number, e.g. "01" */
  id: string;
  title: string;
  category: string;
  year: string;
  /** Short case-study paragraph for the fullscreen view */
  description: string;
  /** Tools used on the project */
  tools: string[];
  /**
   * Path to preview video or image (relative to public/).
   * Set to null to use the built-in editorial placeholder.
   */
  preview: string | null;
  /** Whether preview is a video (true) or image (false) */
  previewIsVideo: boolean;
  /**
   * "Before" media path for the comparison component.
   * e.g. '/projects/project-01-before.mp4'
   */
  before: string | null;
  beforeIsVideo: boolean;
  /**
   * "After" media path for the comparison component.
   * e.g. '/projects/project-01-after.mp4'
   */
  after: string | null;
  afterIsVideo: boolean;
  /** Optional Instagram reel / post URL */
  instagramUrl?: string;
  /**
   * Accent color used for placeholder panel styling.
   * Also used as a subtle accent in the fullscreen view.
   */
  accentColor: string;
}

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Untitled Project One',
    category: 'MOTION DESIGN',
    year: '2025',
    description:
      'A cinematic motion design project exploring rhythm, typography, and visual storytelling through dynamic editing and deliberate color grading.',
    tools: ['After Effects', 'Premiere Pro', 'Lightroom'],
    preview: '/project footage/after/rawedit1(after).webm',
    previewIsVideo: true,
    before: '/project footage/before/Raw1trail(before).webm',
    beforeIsVideo: true,
    after: '/project footage/after/rawedit1(after).webm',
    afterIsVideo: true,
    instagramUrl: 'https://instagram.com',
    accentColor: '#dd0200',
  },
  {
    id: '02',
    title: 'Untitled Project Two',
    category: 'VIDEO EDITING',
    year: '2025',
    description:
      'An editorial video cut for a lifestyle brand, focusing on pacing, sound design integration, and narrative structure from footage to final export.',
    tools: ['Premiere Pro', 'After Effects', 'Photoshop'],
    preview: '/project footage/after/ashton hall (after).webm',
    previewIsVideo: true,
    before: '/project footage/after/ashton hall (after).webm',
    beforeIsVideo: true,
    after: '/project footage/after/ashton hall (after).webm',
    afterIsVideo: true,
    instagramUrl: 'https://instagram.com',
    accentColor: '#1a0706',
  },
  {
    id: '03',
    title: 'Untitled Project Three',
    category: 'BRANDING',
    year: '2024',
    description:
      'Full brand identity for an emerging creative studio — logo system, color palette definition, type hierarchy, and motion brand guidelines.',
    tools: ['Illustrator', 'InDesign', 'Photoshop'],
    preview: '/project footage/after/first mg reel after.webm',
    previewIsVideo: true,
    before: '/project footage/after/first mg reel after.webm',
    beforeIsVideo: true,
    after: '/project footage/after/first mg reel after.webm',
    afterIsVideo: true,
    instagramUrl: 'https://instagram.com',
    accentColor: '#55100d',
  },
  {
    id: '04',
    title: 'Untitled Project Four',
    category: 'COLOR GRADE',
    year: '2024',
    description:
      'Narrative film color grade from raw log footage — transforming neutral captures into a deliberate visual atmosphere with balanced tonality.',
    tools: ['Lightroom', 'Premiere Pro', 'Photoshop'],
    preview: '/project footage/after/Raw3edit (after).webm',
    previewIsVideo: true,
    before: '/project footage/before/Raw3trail(before).webm',
    beforeIsVideo: true,
    after: '/project footage/after/Raw3edit (after).webm',
    afterIsVideo: true,
    instagramUrl: 'https://instagram.com',
    accentColor: '#0B0B0B',
  },
];
