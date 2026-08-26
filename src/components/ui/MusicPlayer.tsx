/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export interface MusicPlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The source URL of the audio file or YouTube video */
  src?: string;
  /** The URL of the album cover image */
  coverArt?: string;
  /** Whether to auto-play the audio when loaded */
  autoPlay?: boolean;
}

const TARGET_VOLUME = 1.0;

export function MusicPlayer({
  className,
  src = 'https://www.youtube.com/watch?v=lCKU-tI-upI&list=PLXiA6J3GRlnPx1V6GFVQpkzGyaCoIgeNN&index=5',
  coverArt = '/worry_cover.jpg',
  autoPlay = false,
  ...props
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  
  const fadeTweenRef = useRef<gsap.core.Tween | null>(null);
  const currentVolumeRef = useRef<number>(0.0);

  // Extract YouTube ID if it's a YouTube URL
  const getYoutubeId = (url: string) => {
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&?]+)/
    );
    return match ? match[1] : null;
  };

  const youtubeId = src ? getYoutubeId(src) : null;

  // Unified volume updater (native audio & YouTube API)
  const updateVolume = (v: number) => {
    currentVolumeRef.current = v;
    if (audioRef.current) {
      audioRef.current.volume = v;
    }
    if (youtubeId && iframeRef.current?.contentWindow) {
      const ytVolume = Math.round(v * 100);
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: 'setVolume', args: [ytVolume] }),
        '*'
      );
    }
  };

  useEffect(() => {
    if (isPlaying) {
      // Start audio playback silently, then fade in
      if (youtubeId && iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'setVolume', args: [Math.round(currentVolumeRef.current * 100)] }),
          '*'
        );
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
          '*'
        );
      } else if (audioRef.current) {
        audioRef.current.volume = currentVolumeRef.current;
        audioRef.current.play().catch(() => setIsPlaying(false));
      }

      // Smooth fade-in
      if (fadeTweenRef.current) fadeTweenRef.current.kill();
      const volObj = { val: currentVolumeRef.current };
      fadeTweenRef.current = gsap.to(volObj, {
        val: TARGET_VOLUME,
        duration: 0.7,
        ease: 'power2.out',
        onUpdate: () => updateVolume(volObj.val),
      });
    } else {
      // Smooth fade-out, then pause audio once volume is 0
      if (fadeTweenRef.current) fadeTweenRef.current.kill();
      const volObj = { val: currentVolumeRef.current };
      fadeTweenRef.current = gsap.to(volObj, {
        val: 0.0,
        duration: 0.7,
        ease: 'power2.out',
        onUpdate: () => updateVolume(volObj.val),
        onComplete: () => {
          if (youtubeId && iframeRef.current?.contentWindow) {
            iframeRef.current.contentWindow.postMessage(
              JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
              '*'
            );
          } else {
            audioRef.current?.pause();
          }
        },
      });
    }
  }, [isPlaying, youtubeId]);

  // Clean up timers/animations on unmount
  useEffect(() => {
    return () => {
      if (fadeTweenRef.current) {
        fadeTweenRef.current.kill();
      }
    };
  }, []);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    // Reset volume to 0 so next play fades in correctly from silence
    updateVolume(0.0);
  };

  return (
    <div
      className={cn('fixed right-6 top-6 z-50 select-none', className)}
      {...props}
    >
      {youtubeId ? (
        <iframe
          ref={iframeRef}
          className="hidden"
          src={`https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&autoplay=${
            autoPlay ? 1 : 0
          }&controls=0`}
          allow="autoplay"
        />
      ) : (
        <audio
          ref={audioRef}
          src={src}
          onEnded={handleEnded}
          className="hidden"
        />
      )}

      {/* Mini Turntable Container */}
      <div
        className="relative cursor-pointer h-24 w-24 md:h-28 md:w-28 group transition-transform duration-300 hover:scale-105 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD0200] focus-visible:ring-offset-2"
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            togglePlay();
          }
        }}
        title={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        {/* Tonearm */}
        <motion.div
          className="absolute z-20 top-[-6%] right-[-12%] origin-top-right w-[60%] h-[15%] pointer-events-none"
          initial={{ rotate: 10 }}
          animate={{ rotate: isPlaying ? -20 : 10 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Tonearm base */}
          <div className="absolute top-0 right-0 w-4 h-4 md:w-5 md:h-5 rounded-full bg-zinc-300 dark:bg-zinc-700 shadow-md transform translate-x-1/2 -translate-y-1/2 border-2 border-zinc-100 dark:border-zinc-800 z-10" />
          {/* Tonearm stick & Needle */}
          <div className="absolute top-0 right-1.5 md:right-2 w-[90%] h-1 bg-zinc-300 dark:bg-zinc-600 rounded-full origin-right -rotate-12 shadow-sm flex items-center justify-start">
            {/* Needle */}
            <div className="w-2 h-2 md:w-3 md:h-3 bg-zinc-800 dark:bg-zinc-400 rounded-full shadow-md transform -translate-x-1/2" />
          </div>
        </motion.div>

        {/* Record Disc */}
        <div
          className={cn(
            'relative w-full h-full rounded-full border-4 border-black/10 dark:border-white/10 shadow-lg overflow-hidden shadow-black/30 bg-black animate-spin'
          )}
          style={{
            animationDuration: '4s',
            animationPlayState: isPlaying ? 'running' : 'paused',
          }}
        >
          {/* Album Cover Background */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-90 transition-opacity"
            style={{ backgroundImage: `url(${coverArt})` }}
          />

          {/* Grooves Overlay (Multiple dark gradient rings) */}
          <div
            className="absolute inset-0 rounded-full border border-black/20"
            style={{
              background:
                'radial-gradient(circle, transparent 20%, rgba(0,0,0,0.4) 21%, transparent 22%, transparent 35%, rgba(0,0,0,0.5) 36%, transparent 37%, transparent 50%, rgba(0,0,0,0.3) 51%, transparent 52%, transparent 65%, rgba(0,0,0,0.6) 66%, transparent 67%, transparent 80%, rgba(0,0,0,0.4) 81%, transparent 82%)',
            }}
          />

          {/* Glare effect */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.2) 100%)',
            }}
          />

          {/* Center Hole and Label Area */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 rounded-full bg-zinc-900 border border-zinc-700 shadow-inner flex items-center justify-center">
            {/* The very center pin hole */}
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-zinc-300 dark:bg-zinc-600 rounded-full shadow-inner border border-black/40" />
          </div>
        </div>

        {/* Small Play/Pause Indicator Overlay on Hover */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
          {isPlaying ? (
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
