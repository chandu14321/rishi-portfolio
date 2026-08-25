/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About";
import { Projects } from "./components/Projects/Projects";
import { SectionMarquee } from "./components/Projects/SectionMarquee";
import { HeroGrid } from "./components/Hero/HeroGrid";
import { ImageTrail } from "./components/ui/ImageTrail";
import { MusicPlayer } from "./components/ui/MusicPlayer";

const TRAIL_ICONS = [
  "/trail/box-arrow-left.jpg",
  "/trail/box-arrow-right-smoke.jpg",
  "/trail/pen-tool.jpg",
  "/trail/horizontal-resize.jpg",
  "/trail/hand-tool.jpg",
  "/trail/box-arrow-left.jpg",
  "/trail/box-arrow-right-smoke.jpg",
  "/trail/pen-tool.jpg",
  "/trail/horizontal-resize.jpg",
  "/trail/hand-tool.jpg",
  "/trail/box-arrow-left.jpg",
  "/trail/box-arrow-right-smoke.jpg",
  "/trail/pen-tool.jpg",
  "/trail/horizontal-resize.jpg",
  "/trail/hand-tool.jpg",
  "/trail/box-arrow-left.jpg",
  "/trail/box-arrow-right-smoke.jpg",
  "/trail/pen-tool.jpg",
  "/trail/horizontal-resize.jpg",
  "/trail/hand-tool.jpg",
];

export default function App() {
  return (
    <div
      id="portfolio-app-root"
      className="relative min-h-screen w-full select-none bg-white text-[#0B0B0B]"
    >
      {/* 1. Global Background Grid & Wrinkled Paper Creases (Stretches across all scrolled content) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <HeroGrid />
      </div>

      {/* 2. Interactive Cursor Image Trail (Tracks mouse movements globally) */}
      <ImageTrail
        images={TRAIL_ICONS}
        imageWidth={64}
        imageHeight={64}
        threshold={36}
        duration={1.4}
      />

      {/* 3. Page Sections Layer */}
      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Hero — untouched */}
        <Hero />

        {/* Marquee separator: Hero → Projects (Black theme) */}
        <SectionMarquee
          text="MY PROJECTS"
          direction="ltr"
          speed={5}
          theme="black"
        />

        {/* Projects section */}
        <Projects />

        {/* Marquee separator: Projects → About (White theme) */}
        <SectionMarquee
          text="BRANDING / GRAPHIC DESIGN"
          direction="rtl"
          speed={7.5}
          theme="white"
        />

        {/* About — untouched */}
        <About />
      </div>

      {/* 4. Fixed Media Turntable Controller */}
      <MusicPlayer
        src="https://www.youtube.com/watch?v=lCKU-tI-upI&list=PLXiA6J3GRlnPx1V6GFVQpkzGyaCoIgeNN&index=5"
        coverArt="/worry_cover.jpg"
      />
    </div>
  );
}
