/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavItem {
  id: string;
  label: string;
  href: string;
  badge?: string;
  isHot?: boolean;
}

export interface VideoProjectMetadata {
  id: string;
  title: string;
  client: string;
  role: string;
  year: string;
  duration: string;
  fps: number;
  aspectRatio: string;
  thumbnail: string;
  category: 'Narrative' | 'Commercial' | 'Music Video' | 'Documentary' | 'Color Grade';
}

export interface EditorSettings {
  showGridGuides: boolean;
  showTimecode: boolean;
  themeMode: 'paper' | 'darkroom';
  activeRole: string;
}
