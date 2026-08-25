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
        <div className="w-full md:w-auto xl:w-[360px] flex-shrink-0 mb-12 xl:mb-0 flex justify-center xl:block">
          <div
            className="relative bg-zinc-50/10 border-2 border-red-500 flex flex-col items-center justify-center shadow-sm select-none w-full max-w-[360px] md:max-w-none aspect-[0.48] xl:aspect-auto xl:w-[360px] xl:h-[750px]"
            title="Profile Photo Crop Tool View"
          >
            {/* Corner Resize Handles */}
            <div className="absolute -top-[6px] -left-[6px] w-[10px] h-[10px] bg-white border-2 border-red-500 cursor-nwse-resize z-20" />
            <div className="absolute -top-[6px] -right-[6px] w-[10px] h-[10px] bg-white border-2 border-red-500 cursor-nesw-resize z-20" />
            <div className="absolute -bottom-[6px] -left-[6px] w-[10px] h-[10px] bg-white border-2 border-red-500 cursor-nesw-resize z-20" />
            <div className="absolute -bottom-[6px] -right-[6px] w-[10px] h-[10px] bg-white border-2 border-red-500 cursor-nwse-resize z-20" />

            {/* Side Resize Handles */}
            <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-[12px] h-[10px] bg-white border-2 border-red-500 cursor-ns-resize z-20" />
            <div className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-[12px] h-[10px] bg-white border-2 border-red-500 cursor-ns-resize z-20" />
            <div className="absolute top-1/2 -translate-y-1/2 -left-[6px] w-[10px] h-[12px] bg-white border-2 border-red-500 cursor-ew-resize z-20" />
            <div className="absolute top-1/2 -translate-y-1/2 -right-[6px] w-[10px] h-[12px] bg-white border-2 border-red-500 cursor-ew-resize z-20" />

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
              className="absolute inset-0 w-full h-full object-contain object-bottom z-[1] mix-blend-multiply opacity-[0.78]"
              draggable={false}
            />
          </div>
        </div>

        {/* ── Spacer 1 (Desktop: 1 box = 51.2px) ── */}
        <div className="hidden xl:block w-[51.2px] flex-shrink-0" />

        {/* ── Column 2: Bio Text & Education ── */}
        {/* Width: 6.5 boxes = 332.8px */}
        <div className="w-full md:w-1/2 xl:w-[560px] flex-shrink-0 flex flex-col justify-start text-[#111111] mb-12 xl:mb-0 -translate-y-[-40px]">
          {/* HELLO — 112px / 900 / 0.88 / -0.04em */}
          <h1 className="font-display font-black text-[56px] md:text-[80px] lg:text-[112px] leading-[0.88] uppercase tracking-[-0.04em] text-[#111111] -translate-x-[10px] ">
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
            className="font-display font-bold  leading-[1.25] text-[#111111] mt-5 pl-0 ml-0"
            style={{ fontSize: "18px" }}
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
            className="font-sans font-normal leading-[1.3] text-[#111111] mt-4 space-y-4 w-full pl-0 ml-0"
            style={{ fontSize: "18px" }}
          >
            <p>
              Creating has never felt like a hobby to me. It's just how I
              process the world.
            </p>
            <p className="mt-5">
              I've always been drawn to ideas that are a little different —
              things that make you pause for a second, look twice, or think a
              little deeper. That's probably why I enjoy everything from
              branding and photography to music, drawing, filmmaking, and
              reading. They all tell stories in their own way.
            </p>
            <p className="mt-5">
              Right now I'm studying Video Editing &amp; Motion Design in India
              while working with people and brands that trust me to bring their
              ideas to life.
            </p>
          </div>

          {/* SECTION HEADING: EDUCATION — 50px / 900 / 0.9 / -0.035em */}
          <div className="mt-12 w-full">
            <h2 className="font-display font-black text-[32px] md:text-[40px] lg:text-[50px] leading-[0.9] uppercase tracking-[-0.035em] text-[#111111] mb-4">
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
                className="font-display font-bold leading-[1.25]  text-[#111111] pl-0 ml-0"
                style={{ fontSize: "17px" }}
              >
                Bachelor of Design in Graphic Design
              </h4>
              {/* SECONDARY — 16px / 400 / 1.25 */}
              <p
                className="font-sans font-normal text-[16px] leading-[1.25] 
               mt-3 pl-0 ml-0"
              >
                Lovely Professional University | 2024 - 2028
              </p>
            </div>
          </div>
        </div>

        {/* ── Spacer 2 (Desktop: 1 box = 51.2px) ── */}
        <div className="hidden xl:block w-[51.2px] flex-shrink-0" />

        {/* ── Column 3: Skills & Experience ── */}
        {/* Responsive desktop width: target 300–360px */}
        <div className="w-full md:w-full xl:w-[380px] flex-shrink-0 flex flex-col md:flex-row xl:flex-col justify-start items-start md:gap-x-12 xl:gap-x-0 pr-[20px]">
          {/* Skills Section */}
          <div className="w-full md:w-1/2 xl:w-full flex-shrink-0">
            {/* SECTION HEADING: SKILLS — 50px / 900 / 0.9 / -0.035em */}
            <h2 className="font-display font-black text-[32px] md:text-[40px] lg:text-[50px] leading-[0.9] uppercase tracking-[-0.035em] text-[#111111] mb-[28px]">
              <KineticTextReveal
                text="Skills"
                splitBy="characters"
                stagger={0.04}
                distance={18}
                direction="up"
              />
            </h2>

            {/* Skills Grid — 3 cols of 72px icons with 20px gap = 256px */}
            <div className="grid grid-cols-3 gap-5 w-full max-w-[256px] mb-12">
              {/* Photoshop (Ps) */}
              <div className="w-[72px] h-[72px] bg-[#001c33] text-[#00a8ff] flex items-center justify-center font-bold text-[21px] rounded-2xl shadow-sm border border-[#00a8ff]/10">
                Ps
              </div>
              {/* Illustrator (Ai) */}
              <div className="w-[72px] h-[72px] bg-[#221000] text-[#ff9a00] flex items-center justify-center font-bold text-[21px] rounded-2xl shadow-sm border border-[#ff9a00]/10">
                Ai
              </div>
              {/* After Effects (Ae) */}
              <div className="w-[72px] h-[72px] bg-[#120024] text-[#cf96ff] flex items-center justify-center font-bold text-[21px] rounded-2xl shadow-sm border border-[#cf96ff]/10">
                Ae
              </div>
              {/* Premiere Pro (Pr) */}
              <div className="w-[72px] h-[72px] bg-[#001a18] text-[#00e5c5] flex items-center justify-center font-bold text-[21px] rounded-2xl shadow-sm border border-[#00e5c5]/10">
                Pr
              </div>
              {/* Procreate */}
              <div className="w-[72px] h-[72px] bg-[#161a22] text-white flex items-center justify-center font-bold rounded-2xl shadow-sm border border-zinc-800 relative overflow-hidden">
                <span className="relative z-10 text-white font-serif italic font-black text-[22px]">
                  P
                </span>
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00ffd2]/30 via-[#7000ff]/30 to-[#ff0055]/30 opacity-70 pointer-events-none" />
              </div>
              {/* Blender */}
              <div className="w-[72px] h-[72px] bg-[#e87d0d]/10 text-[#e87d0d] flex items-center justify-center font-bold rounded-2xl shadow-sm border border-[#e87d0d]/20 relative overflow-hidden">
                <svg
                  viewBox="0 0 24 24"
                  className="w-8 h-8 fill-[#e87d0d]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5zm.36-4.93l-.4 4.07h-1.92l-.4-4.07V6.5h2.72v5.07z"
                    className="opacity-25"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Experience Section */}
          <div className="w-full md:w-1/2 xl:w-full flex-shrink-0 mt-8 md:mt-0 xl:mt-4">
            {/* SECTION HEADING: EXPERIENCE — 50px / 900 / 0.9 / -0.035em */}
            <h2 className="font-display font-black text-[32px] md:text-[40px] lg:text-[50px] leading-[0.9] uppercase tracking-[-0.035em] text-[#111111] mb-5">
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
                <span className="font-display font-bold  text-[22px] leading-[1.2] text-[#111111] block">
                  2023 - Present
                </span>
                <h4
                  className="font-display text-[12px] leading-[1.25] text-[#111111] mt-3"
                  style={{ fontSize: "16px" }}
                >
                  Video Editor &amp; Motion Designer
                </h4>
                <p className="font-sans font-normal text-[16px] leading-[1.25]  mt-3">
                  (Freelance)
                </p>
              </div>

              {/* Experience Item 2 — date/title/secondary all share the same left edge */}
              <div className="w-full">
                <span className="font-display font-bold text-[22px] leading-[1.2]  text-[#111111] block">
                  2024 - 2025
                </span>
                <h4
                  className="font-display font-black text-[16px] leading-[1.25] text-[#111111] mt-3"
                  style={{ fontSize: "17px" }}
                >
                  Lead Motion Designer &amp; VFX Artist
                </h4>
                <p className="font-sans font-normal text-[16px] leading-[1.25] mt-3">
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
