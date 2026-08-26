/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Layout grid-box calculations (our grid box = 51.2px):
 *
 * Reference boxes are 10% smaller (46.08px each).
 * We use the SAME box counts, just at our 51.2px size.
 *
 * Left margin:    1.5 boxes =  76.8px
 * Crop box:       360px wide, 750px tall (tall editorial portrait frame)
 * Gap 1:          1   box   =  51.2px
 * Center column:  responsive desktop column, target max-width 560px
 * Gap 2:          1   box   =  51.2px
 * Right column:   responsive desktop column, target max-width 360px
 * Right margin:   1.5 boxes =  76.8px
 * ─────────────────────────────────
 * Total:          22  boxes = 1126.4px
 */

import React from "react";
import { KineticTextReveal } from "../ui/kinetic-text-reveal";

// Typography hierarchy:
// 900 = display headings (HELLO, SKILLS, EXPERIENCE, EDUCATION)
// 600 = intro, dates, degree and job titles
// 400 = body copy and secondary information
export const About: React.FC = () => {
  return (
    <section
      id="about-section"
      className="relative w-full min-h-screen py-20 bg-transparent z-10 overflow-x-hidden"
    >
      {/* Desktop: fixed box-count layout. Mobile/Tablet: responsive padding */}
      <div className="w-full mx-auto px-6 sm:px-12 xl:px-0 xl:pl-[76.8px] xl:pr-[76.8px] flex flex-col md:flex-row items-start text-[#111111]">
        {/* ── Column 1: Crop Tool Placeholder ── */}
        {/* Width: 5.5 boxes = 281.6px, Height: 14 boxes = 716.8px */}
        <div className="w-full md:w-auto xl:w-90 shrink-0 mb-12 xl:mb-0 flex justify-center xl:block">
          <div
            className="relative bg-zinc-50/10 border-2 border-red-500 flex flex-col items-center justify-center shadow-sm select-none w-full max-w-90 md:max-w-none aspect-[0.48] xl:aspect-auto xl:w-90 xl:h-187.5"
            title="Profile Photo Crop Tool View"
          >
            {/* Corner Resize Handles */}
            <div className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border-2 border-red-500 cursor-nwse-resize z-20" />
            <div className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border-2 border-red-500 cursor-nesw-resize z-20" />
            <div className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border-2 border-red-500 cursor-nesw-resize z-20" />
            <div className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border-2 border-red-500 cursor-nwse-resize z-20" />

            {/* Side Resize Handles */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-2.5 bg-white border-2 border-red-500 cursor-ns-resize z-20" />
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-2.5 bg-white border-2 border-red-500 cursor-ns-resize z-20" />
            <div className="absolute top-1/2 -translate-y-1/2 -left-1.5 w-2.5 h-3 bg-white border-2 border-red-500 cursor-ew-resize z-20" />
            <div className="absolute top-1/2 -translate-y-1/2 -right-1.5 w-2.5 h-3 bg-white border-2 border-red-500 cursor-ew-resize z-20" />

            {/* Rule of Thirds Crop Grid lines */}
            <div className="absolute top-0 bottom-0 left-[33.33%] w-0 border-l border-red-500/20 border-dashed pointer-events-none" />
            <div className="absolute top-0 bottom-0 left-[66.66%] w-0 border-l border-red-500/20 border-dashed pointer-events-none" />
            <div className="absolute left-0 right-0 top-[33.33%] h-0 border-t border-red-500/20 border-dashed pointer-events-none" />
            <div className="absolute left-0 right-0 top-[66.66%] h-0 border-t border-red-500/20 border-dashed pointer-events-none" />

            {/* Viewfinder focus box corners */}
            <div className="w-10 h-10 border-t-2 border-l-2 border-zinc-300/40 absolute top-6 left-6 pointer-events-none" />
            <div className="w-10 h-10 border-t-2 border-r-2 border-zinc-300/40 absolute top-6 right-6 pointer-events-none" />
            <div className="w-10 h-10 border-b-2 border-l-2 border-zinc-300/40 absolute bottom-6 left-6 pointer-events-none" />
            <div className="w-10 h-10 border-b-2 border-r-2 border-zinc-300/40 absolute bottom-6 right-6 pointer-events-none" />

            {/* Portrait Photo — blended with bg grid */}
            <img
              src="/assets/portrait.png"
              alt="Rishi Charan portrait"
              className="absolute inset-0 w-full h-full object-contain object-bottom z-1 mix-blend-multiply opacity-80"
              draggable={false}
            />
          </div>
        </div>

        {/* ── Spacer 1 (Desktop: 1 box = 51.2px) ── */}
        <div className="hidden xl:block w-[51.2px] shrink-0" />

        {/* ── Column 2: Bio Text & Education ── */}
        {/* Width: 6.5 boxes = 332.8px */}
        <div className="w-full md:w-1/2 xl:w-140 shrink-0 flex flex-col justify-start text-[#120605] mb-12 xl:mb-0 translate-y-10">
          {/* HELLO — 112px / 900 / 0.88 / -0.04em */}
          <h1 className="font-display font-black text-[56px] md:text-[80px] lg:text-[112px] leading-[0.88] uppercase tracking-[-0.04em] text-[#120605] -translate-x-2.5">
            <KineticTextReveal
              text="Hello"
              splitBy="characters"
              stagger={0.06}
              staggerFrom="center"
              distance={24}
              direction="up"
            />
          </h1>

          {/* INTRO / NAME — 18px / 600 / 1.25 */}
          <h3
            className="font-display font-bold leading-tight text-[#120605] mt-5 pl-0 ml-0 text-lg md:text-xl"
          >
            <KineticTextReveal
              text="Hi, I'm Rishi Charan."
              splitBy="words"
              stagger={0.06}
              delay={0.15}
              distance={16}
              direction="up"
            />
          </h3>

          {/* BODY PARAGRAPHS — 18px / 400 / 1.3 */}
          <div
            className="font-sans font-normal leading-relaxed text-[#2D2524] mt-4 space-y-4 w-full pl-0 ml-0 text-base md:text-[17px]"
          >
            <p>
              Creating has never felt like a hobby to me. It's just how I
              process the world.
            </p>
            <p className="mt-4">
              I've always been drawn to ideas that are a little different —
              things that make you pause for a second, look twice, or think a
              little deeper. That's probably why I enjoy everything from
              branding and photography to music, drawing, filmmaking, and
              reading. They all tell stories in their own way.
            </p>
            <p className="mt-4">
              Right now I'm studying Video Editing &amp; Motion Design in India
              while working with people and brands that trust me to bring their
              ideas to life.
            </p>
          </div>

          {/* SECTION HEADING: EDUCATION — 50px / 900 / 0.9 / -0.035em */}
          <div className="mt-12 w-full">
            <h2 className="font-display font-black text-[32px] md:text-[40px] lg:text-[50px] leading-[0.9] uppercase tracking-[-0.035em] text-[#120605] mb-4">
              <KineticTextReveal
                text="Education"
                splitBy="characters"
                stagger={0.035}
                distance={18}
                direction="up"
              />
            </h2>
            <div className="py-1 pl-0 border-l-0">
              {/* DEGREE — 17px / 600 / 1.25 */}
              <h4
                className="font-display font-bold leading-tight text-[#120605] text-base md:text-lg"
              >
                Bachelor of Design in Graphic Design
              </h4>
              {/* SECONDARY — 16px / 400 / 1.25 */}
              <p
                className="font-sans font-normal text-sm md:text-base leading-tight text-[#5A5250] mt-2"
              >
                Lovely Professional University | 2024 - 2028
              </p>
            </div>
          </div>

          {/* ── Actions: Download Resume & Connect Links ── */}
          <div className="mt-10 pt-6 border-t border-[#120605]/10 w-full flex flex-wrap items-center gap-3.5">
            {/* Download Resume Button */}
            <a
              href="/resume.pdf"
              download="Rishi_Charan_Resume.pdf"
              className="inline-flex items-center gap-2.5 bg-[#120605] hover:bg-[#DD0200] text-white px-5 py-3 rounded-full font-extended text-xs font-bold uppercase tracking-wider shadow-md transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD0200] focus-visible:ring-offset-2 group cursor-pointer"
              title="Download Rishi Charan's Resume"
            >
              <img
                src="/sketch/resume.png"
                alt=""
                className="w-5 h-5 invert object-contain shrink-0"
              />
              <span>Download Resume</span>
              <img
                src="/sketch/download.png"
                alt=""
                className="w-4 h-4 invert object-contain shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>

            {/* Social Connect Pills */}
            <div className="flex items-center gap-2">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/80 hover:bg-[#120605] hover:text-white text-[#120605] border border-[#120605]/15 shadow-xs transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD0200] group"
                aria-label="Instagram Profile"
                title="Instagram"
              >
                <img
                  src="/sketch/instagram.png"
                  alt="Instagram"
                  className="w-5 h-5 object-contain group-hover:invert"
                />
              </a>

              {/* Discord */}
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/80 hover:bg-[#120605] hover:text-white text-[#120605] border border-[#120605]/15 shadow-xs transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD0200] group"
                aria-label="Discord Profile"
                title="Discord"
              >
                <img
                  src="/sketch/discord.png"
                  alt="Discord"
                  className="w-5 h-5 object-contain group-hover:invert"
                />
              </a>

              {/* Copy / Direct Link */}
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                }}
                className="p-2.5 rounded-full bg-white/80 hover:bg-[#120605] hover:text-white text-[#120605] border border-[#120605]/15 shadow-xs transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD0200] group cursor-pointer"
                aria-label="Copy Portfolio Link"
                title="Copy Portfolio Link"
              >
                <img
                  src="/sketch/link.png"
                  alt="Link"
                  className="w-5 h-5 object-contain group-hover:invert"
                />
              </button>
            </div>
          </div>
        </div>

        {/* ── Spacer 2 (Desktop: 1 box = 51.2px) ── */}
        <div className="hidden xl:block w-[51.2px] shrink-0" />

        {/* ── Column 3: Skills & Experience ── */}
        {/* Responsive desktop width: target 300–360px */}
        <div className="w-full md:w-full xl:w-95 shrink-0 flex flex-col md:flex-row xl:flex-col justify-start items-start md:gap-x-12 xl:gap-x-0 pr-5">
          {/* Skills Section */}
          <div className="w-full md:w-1/2 xl:w-full shrink-0">
            {/* SECTION HEADING: SKILLS — 50px / 900 / 0.9 / -0.035em */}
            <h2 className="font-display font-black text-[32px] md:text-[40px] lg:text-[50px] leading-[0.9] uppercase tracking-[-0.035em] text-[#120605] mb-7">
              <KineticTextReveal
                text="Skills"
                splitBy="characters"
                stagger={0.04}
                distance={18}
                direction="up"
              />
            </h2>

            {/* Skills Grid — 3 cols of 72px icons with 20px gap = 256px */}
            <div className="grid grid-cols-3 gap-5 w-full max-w-64 mb-12">
              {/* Photoshop (Ps) */}
              <div className="w-18 h-18 bg-[#001c33] text-[#00a8ff] flex items-center justify-center font-bold text-xl rounded-2xl shadow-sm border border-[#00a8ff]/10">
                Ps
              </div>
              {/* Illustrator (Ai) — Hand-drawn Sketch Icon */}
              <div className="w-18 h-18 bg-[#221000] text-[#ff9a00] flex items-center justify-center font-bold text-xl rounded-2xl shadow-sm border border-[#ff9a00]/10 p-2.5">
                <img
                  src="/sketch/ai.png"
                  alt="Illustrator"
                  className="w-full h-full object-contain filter invert"
                />
              </div>
              {/* After Effects (Ae) */}
              <div className="w-18 h-18 bg-[#120024] text-[#cf96ff] flex items-center justify-center font-bold text-xl rounded-2xl shadow-sm border border-[#cf96ff]/10">
                Ae
              </div>
              {/* Premiere Pro (Pr) */}
              <div className="w-18 h-18 bg-[#001a18] text-[#00e5c5] flex items-center justify-center font-bold text-xl rounded-2xl shadow-sm border border-[#00e5c5]/10">
                Pr
              </div>
              {/* Lightroom (Lr) — Hand-drawn Sketch Icon */}
              <div className="w-18 h-18 bg-[#001f3f] text-[#39cccc] flex items-center justify-center font-bold text-xl rounded-2xl shadow-sm border border-[#39cccc]/10 p-2.5">
                <img
                  src="/sketch/lr.png"
                  alt="Lightroom"
                  className="w-full h-full object-contain filter invert"
                />
              </div>
              {/* InDesign (Id) — Hand-drawn Sketch Icon */}
              <div className="w-18 h-18 bg-[#2b001a] text-[#ff3366] flex items-center justify-center font-bold text-xl rounded-2xl shadow-sm border border-[#ff3366]/10 p-2.5">
                <img
                  src="/sketch/id.png"
                  alt="InDesign"
                  className="w-full h-full object-contain filter invert"
                />
              </div>
            </div>
          </div>

          {/* Experience Section */}
          <div className="w-full md:w-1/2 xl:w-full shrink-0 mt-8 md:mt-0 xl:mt-4">
            {/* SECTION HEADING: EXPERIENCE — 50px / 900 / 0.9 / -0.035em */}
            <h2 className="font-display font-black text-[32px] md:text-[40px] lg:text-[50px] leading-[0.9] uppercase tracking-[-0.035em] text-[#120605] mb-5">
              <KineticTextReveal
                text="Experience"
                splitBy="characters"
                stagger={0.035}
                distance={18}
                direction="up"
              />
            </h2>
            <div className="space-y-6 py-1 pl-0 ml-0">
              {/* Experience Item 1 — date/title/secondary all share the same left edge */}
              <div className="w-full">
                <span className="font-display font-bold text-xl md:text-[22px] leading-tight text-[#DD0200] block">
                  2023 - Present
                </span>
                <h4
                  className="font-display font-bold text-base md:text-[17px] leading-tight text-[#120605] mt-2"
                >
                  Video Editor &amp; Motion Designer
                </h4>
                <p className="font-sans font-normal text-sm md:text-base leading-tight text-[#5A5250] mt-1">
                  (Freelance)
                </p>
              </div>

              {/* Experience Item 2 — date/title/secondary all share the same left edge */}
              <div className="w-full">
                <span className="font-display font-bold text-xl md:text-[22px] leading-tight text-[#DD0200] block">
                  2024 - 2025
                </span>
                <h4
                  className="font-display font-bold text-base md:text-[17px] leading-tight text-[#120605] mt-2"
                >
                  Lead Motion Designer &amp; VFX Artist
                </h4>
                <p className="font-sans font-normal text-sm md:text-base leading-tight text-[#5A5250] mt-1">
                  Macbease Inc
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
