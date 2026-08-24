/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const About: React.FC = () => {
  return (
    <section
      id="about-section"
      className="relative w-full min-h-screen py-20 px-6 sm:px-12 md:px-20 lg:px-24 flex items-center justify-center bg-transparent z-10"
    >
      <div className="w-full max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Column 1: Custom Vector Crop Tool Placeholder Box (Left, 4 cols) */}
        <div className="lg:col-span-4 flex justify-center w-full">
          <div 
            className="relative w-full max-w-[320px] aspect-[2/3] bg-zinc-50/10 border-2 border-red-500 flex flex-col items-center justify-center shadow-sm select-none"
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

            {/* Center Focus Reticle */}
            <div className="w-6 h-6 border border-zinc-300/40 rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-zinc-300/40 rounded-full" />
            </div>

            {/* Placeholder Text */}
            <span className="text-[10px] tracking-[0.2em] font-medium text-zinc-400 mt-4 uppercase">
              Portrait crop
            </span>
          </div>
        </div>

        {/* Column 2: Bio Text & Education (Middle, 5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-start text-[#0B0B0B]">
          {/* Main heading */}
          <h1 className="font-display font-black text-6xl sm:text-7xl lg:text-8xl leading-none uppercase tracking-tighter text-[#0B0B0B]">
            Hello
          </h1>
          
          <h3 className="font-sans font-bold text-[15px] sm:text-[17px] text-[#0B0B0B] mt-5 tracking-tight">
            Hi, I'm Rishi Charan.
          </h3>

          {/* Description paragraphs */}
          <div className="font-sans text-[14px] sm:text-[15px] leading-relaxed text-zinc-700 mt-4 space-y-4 max-w-[480px]">
            <p>
              Creating has never felt like a hobby to me. It's just how I process the world.
            </p>
            <p>
              I've always been drawn to ideas that are a little different — things that make you pause for a second, look twice, or think a little deeper. That's probably why I enjoy everything from branding and photography to music, drawing, filmmaking, and reading. They all tell stories in their own way.
            </p>
            <p>
              Right now I'm studying Video Editing & Motion Design in India while working with people and brands that trust me to bring their ideas to life.
            </p>
          </div>

          {/* Education Block */}
          <div className="mt-12">
            <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tighter text-[#0B0B0B] mb-4">
              Education
            </h2>
            <div className="border-l-2 border-zinc-200 pl-4 py-1">
              <h4 className="font-sans font-bold text-[14px] sm:text-[15px] text-[#0B0B0B]">
                Bachelor of Design in Graphic Design
              </h4>
              <p className="font-sans text-[13px] sm:text-[14px] text-zinc-500 mt-1">
                Lovely Professional University | 2024 - 2028
              </p>
            </div>
          </div>
        </div>

        {/* Column 3: Skills grid & Professional Experience (Right, 3 cols) */}
        <div className="lg:col-span-3 flex flex-col justify-start text-[#0B0B0B] w-full">
          {/* Skills Grid */}
          <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tighter text-[#0B0B0B] mb-5">
            Skills
          </h2>
          
          <div className="grid grid-cols-3 gap-3 w-full max-w-[260px] mb-12">
            {/* Photoshop (Ps) */}
            <div className="aspect-square bg-[#001c33] text-[#00a8ff] flex items-center justify-center font-bold text-[19px] sm:text-[21px] rounded-2xl shadow-sm border border-[#00a8ff]/10">
              Ps
            </div>
            {/* Illustrator (Ai) */}
            <div className="aspect-square bg-[#221000] text-[#ff9a00] flex items-center justify-center font-bold text-[19px] sm:text-[21px] rounded-2xl shadow-sm border border-[#ff9a00]/10">
              Ai
            </div>
            {/* After Effects (Ae) */}
            <div className="aspect-square bg-[#120024] text-[#cf96ff] flex items-center justify-center font-bold text-[19px] sm:text-[21px] rounded-2xl shadow-sm border border-[#cf96ff]/10">
              Ae
            </div>
            {/* Premiere Pro (Pr) */}
            <div className="aspect-square bg-[#001a18] text-[#00e5c5] flex items-center justify-center font-bold text-[19px] sm:text-[21px] rounded-2xl shadow-sm border border-[#00e5c5]/10">
              Pr
            </div>
            {/* Procreate / Pro */}
            <div className="aspect-square bg-[#161a22] text-white flex items-center justify-center font-bold rounded-2xl shadow-sm border border-zinc-800 relative overflow-hidden">
              <span className="relative z-10 text-white font-serif italic font-black text-[22px]">P</span>
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00ffd2]/30 via-[#7000ff]/30 to-[#ff0055]/30 opacity-70 pointer-events-none" />
            </div>
            {/* Blender */}
            <div className="aspect-square bg-[#e87d0d]/10 text-[#e87d0d] flex items-center justify-center font-bold rounded-2xl shadow-sm border border-[#e87d0d]/20 relative overflow-hidden">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#e87d0d]" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5zm.36-4.93l-.4 4.07h-1.92l-.4-4.07V6.5h2.72v5.07z" className="opacity-20" />
                <text x="12" y="15.5" textAnchor="middle" className="font-extrabold text-[9px] fill-[#e87d0d]" fontFamily="sans-serif">3D</text>
              </svg>
            </div>
          </div>

          {/* Professional Experience */}
          <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tighter text-[#0B0B0B] mb-5">
            Experience
          </h2>
          <div className="space-y-6 border-l-2 border-zinc-200 pl-4 py-1">
            {/* Experience Item 1 */}
            <div>
              <span className="font-sans font-bold text-[13px] sm:text-[14px] text-[#0B0B0B]">
                2023 - Present
              </span>
              <h4 className="font-sans font-semibold text-[14px] text-zinc-900 mt-0.5">
                Video Editor & Motion Designer
              </h4>
              <p className="font-sans text-[13px] text-zinc-500">
                Freelance
              </p>
            </div>

            {/* Experience Item 2 */}
            <div>
              <span className="font-sans font-bold text-[13px] sm:text-[14px] text-[#0B0B0B]">
                2024 - 2025
              </span>
              <h4 className="font-sans font-semibold text-[14px] text-zinc-900 mt-0.5">
                Lead Motion Designer & VFX Artist
              </h4>
              <p className="font-sans text-[13px] text-zinc-500">
                Macbease Inc
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
