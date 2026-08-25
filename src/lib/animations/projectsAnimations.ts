/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * All GSAP animation utilities for the Projects section.
 * Pattern mirrors heroAnimations.ts — gsap.context / ctx.revert() for cleanup.
 *
 * ScrollTrigger is registered here once and never re-registered.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// ─── Registration ────────────────────────────────────────────────────────────

let _stRegistered = false;

export const registerScrollTrigger = (): void => {
  if (!_stRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    _stRegistered = true;
  }
};

// ─── Types ───────────────────────────────────────────────────────────────────

/** Viewport-relative bounding rect (from getBoundingClientRect). */
export interface OriginRect {
  top: number;
  left: number;
  right: number;
  bottom: number;
}

// ─── Scroll Trigger ──────────────────────────────────────────────────────────

export interface ProjectScrollTriggerController {
  kill: () => void;
  scrollToIndex: (index: number) => void;
}

/**
 * Creates a pinned scroll trigger for the Projects section.
 * The section is pinned while the user scrolls through (projectCount - 1)
 * viewport-heights worth of scroll distance, one per additional project.
 *
 * The ScrollTrigger instance is STABLE — it is never recreated on re-render.
 * The onIndexChange callback is called via a ref pattern to avoid stale closures.
 *
 * @returns controller with kill() and scrollToIndex(index)
 */
export const createProjectScrollTrigger = (
  sectionEl: HTMLElement,
  projectCount: number,
  onIndexChange: (index: number) => void,
): ProjectScrollTriggerController => {
  registerScrollTrigger();

  if (projectCount <= 1) {
    return {
      kill: () => {},
      scrollToIndex: () => {},
    };
  }

  // Detect touch/no-hover devices — disable snap on mobile for natural momentum
  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  let currentIndex = -1;

  const st = ScrollTrigger.create({
    trigger: sectionEl,
    start: 'top top',
    // Use a function so it recalculates on ScrollTrigger.refresh() (e.g. resize)
    end: () => `+=${(projectCount - 1) * window.innerHeight}`,
    pin: true,
    pinSpacing: true,
    // Snap only on non-touch devices — touch devices use natural momentum
    snap: isTouchDevice
      ? undefined
      : {
          snapTo: 1 / (projectCount - 1),
          duration: { min: 0.2, max: 0.55 },
          ease: 'power2.inOut',
          delay: 0.05,
        },
    onUpdate: (self) => {
      const newIndex = Math.min(
        Math.round(self.progress * (projectCount - 1)),
        projectCount - 1,
      );
      if (newIndex !== currentIndex) {
        currentIndex = newIndex;
        onIndexChange(newIndex);
      }
    },
  });

  const scrollToIndex = (index: number) => {
    if (!st) return;
    const clampedIndex = Math.max(0, Math.min(index, projectCount - 1));
    currentIndex = clampedIndex;
    const totalDist = st.end - st.start;
    const targetScroll = st.start + (clampedIndex / (projectCount - 1)) * totalDist;
    
    // Update scroll position
    window.scrollTo({ top: targetScroll, behavior: 'instant' });
    st.scroll(targetScroll);
  };

  return {
    kill: () => {
      st.kill();
    },
    scrollToIndex,
  };
};

// ─── Preview Transition ──────────────────────────────────────────────────────

/**
 * Transitions between two stacked preview elements using a clip-path wipe.
 * Both elements must be position:absolute inside an overflow:hidden container.
 *
 * @param incoming  The new project's preview element (will be revealed)
 * @param outgoing  The previous project's preview element (will be hidden)
 * @param direction 'forward' wipes from bottom-up, 'backward' from top-down
 */
export const transitionPreview = (
  incoming: HTMLElement,
  outgoing: HTMLElement | null,
  direction: 'forward' | 'backward',
): void => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    gsap.set(incoming, { clipPath: 'inset(0% 0% 0% 0%)', zIndex: 10 });
    if (outgoing) gsap.set(outgoing, { clipPath: 'inset(0% 0% 100% 0%)', zIndex: 1 });
    return;
  }

  const fromClip =
    direction === 'forward' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)';
  const exitClip =
    direction === 'forward' ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)';

  // Kill in-progress tweens to allow immediate responsiveness
  gsap.killTweensOf([incoming, ...(outgoing ? [outgoing] : [])]);

  gsap.set(incoming, { clipPath: fromClip, zIndex: 10 });
  gsap.to(incoming, {
    clipPath: 'inset(0% 0% 0% 0%)',
    duration: 0.85,
    ease: 'power3.inOut',
    overwrite: true,
  });

  if (outgoing) {
    gsap.set(outgoing, { zIndex: 5 });
    gsap.to(outgoing, {
      clipPath: exitClip,
      duration: 0.85,
      ease: 'power3.inOut',
      overwrite: true,
      onComplete: () => {
        gsap.set(outgoing, { zIndex: 1 });
      },
    });
  }
};

// ─── Fullscreen Expand / Collapse ────────────────────────────────────────────

/**
 * Expands the fullscreen overlay from the preview element's viewport position.
 * The overlay must be fixed-positioned and cover the full viewport.
 */
export const expandToFullscreen = (
  overlayEl: HTMLElement,
  originRect: OriginRect,
  onComplete?: () => void,
): void => {
  const { top, left, right, bottom } = originRect;
  const r = window.innerWidth - right;
  const b = window.innerHeight - bottom;
  const startClip = `inset(${top}px ${r}px ${b}px ${left}px)`;

  gsap.set(overlayEl, { visibility: 'visible', clipPath: startClip });
  gsap.to(overlayEl, {
    clipPath: 'inset(0px 0px 0px 0px)',
    duration: 0.85,
    ease: 'power3.inOut',
    onComplete,
  });
};

/**
 * Collapses the fullscreen overlay back toward the original preview position.
 */
export const collapseFromFullscreen = (
  overlayEl: HTMLElement,
  targetRect: OriginRect,
  onComplete?: () => void,
): void => {
  const { top, left, right, bottom } = targetRect;
  const r = window.innerWidth - right;
  const b = window.innerHeight - bottom;
  const endClip = `inset(${top}px ${r}px ${b}px ${left}px)`;

  gsap.to(overlayEl, {
    clipPath: endClip,
    duration: 0.75,
    ease: 'power3.inOut',
    onComplete: () => {
      gsap.set(overlayEl, { visibility: 'hidden', clipPath: '' });
      onComplete?.();
    },
  });
};

// ─── Fullscreen Vertical Diamond Portal Transition ──────────────────────────

/**
 * Vertical Diamond Diagonal Portal Transition.
 *
 * Sequence:
 * 1. Current project contracts into a tall vertical diamond in the center (0.00 → 0.65s)
 * 2. Current diamond travels diagonally out of the viewport (center → top-right corner) (0.55 → 1.15s)
 * 3. Upcoming project diamond enters from the bottom-left corner to center (0.95 → 1.55s)
 * 4. In the center, the diamond expands outward to fill the entire fullscreen (1.55 → 2.30s)
 * 5. Upcoming info panel enters with subtle stagger (1.90 → 2.50s)
 *
 * PREV direction: center → bottom-left (exit); top-right → center (entry).
 */
export const runDiamondSlideTransition = (
  currentEl: HTMLElement,
  upcomingEl: HTMLElement,
  currentInfoEl: HTMLElement | null,
  upcomingInfoEl: HTMLElement | null,
  direction: 'next' | 'prev',
  onMidpoint?: () => void,
  onComplete?: () => void,
): gsap.core.Timeline => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    onMidpoint?.();
    onComplete?.();
    return gsap.timeline();
  }

  const isNext = direction === 'next';

  const currentMedia = currentEl.querySelector<HTMLElement>('.slide-media') || currentEl;
  const upcomingMedia = upcomingEl.querySelector<HTMLElement>('.slide-media') || upcomingEl;

  // Tall vertical diamond polygon coordinates
  const POLYGON_FULL = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  const POLYGON_DIAMOND = 'polygon(50% 5%, 65% 50%, 50% 95%, 35% 50%)';

  // Diagonal corner trajectories:
  // NEXT: Center → Top-Right exit (+120%, -120%); Bottom-Left (-120%, +120%) → Center entry
  // PREV: Center → Bottom-Left exit (-120%, +120%); Top-Right (+120%, -120%) → Center entry
  const exitX = isNext ? 120 : -120;
  const exitY = isNext ? -120 : 120;
  const enterX = isNext ? -120 : 120;
  const enterY = isNext ? 120 : -120;

  // Kill existing tweens
  gsap.killTweensOf([currentEl, currentMedia, upcomingEl, upcomingMedia]);
  if (currentInfoEl) gsap.killTweensOf(currentInfoEl);
  if (upcomingInfoEl) gsap.killTweensOf(upcomingInfoEl);

  // Initial States
  gsap.set(currentEl, {
    xPercent: 0,
    yPercent: 0,
    clipPath: POLYGON_FULL,
    visibility: 'visible',
    zIndex: 2,
    opacity: 1,
  });
  gsap.set(currentMedia, {
    scale: 1,
  });

  gsap.set(upcomingEl, {
    xPercent: enterX,
    yPercent: enterY,
    clipPath: POLYGON_DIAMOND,
    visibility: 'visible',
    zIndex: 3,
    opacity: 1,
  });
  gsap.set(upcomingMedia, {
    scale: 1.05,
  });

  if (currentInfoEl) {
    gsap.set(currentInfoEl, { opacity: 1, y: 0 });
  }
  if (upcomingInfoEl) {
    gsap.set(upcomingInfoEl, { opacity: 0, y: 20 });
  }

  const tl = gsap.timeline({
    onComplete: () => {
      // Clean reset
      gsap.set(upcomingEl, {
        xPercent: 0,
        yPercent: 0,
        clipPath: POLYGON_FULL,
        visibility: 'visible',
        zIndex: 1,
        opacity: 1,
      });
      gsap.set(upcomingMedia, { scale: 1, xPercent: 0, yPercent: 0 });
      if (upcomingInfoEl) gsap.set(upcomingInfoEl, { opacity: 1, y: 0 });

      onComplete?.();
    },
  });

  // ── 1. Current text fades out (0.00 → 0.45s) ──
  if (currentInfoEl) {
    tl.to(
      currentInfoEl,
      {
        opacity: 0,
        y: -20,
        duration: 0.45,
        ease: 'power2.inOut',
      },
      0,
    );
  }

  // ── 2. Current project contracts into diamond at center (0.00 → 0.65s) ──
  tl.to(
    currentEl,
    {
      clipPath: POLYGON_DIAMOND,
      duration: 0.65,
      ease: 'power3.inOut',
    },
    0,
  );

  // ── 3. Current diamond travels out of viewport (center → corner) (0.55 → 1.15s) ──
  tl.to(
    currentEl,
    {
      xPercent: exitX,
      yPercent: exitY,
      duration: 0.6,
      ease: 'power2.in',
    },
    0.55,
  );

  // ── 4. Upcoming diamond travels into viewport (opposite corner → center) (0.95 → 1.55s) ──
  tl.to(
    upcomingEl,
    {
      xPercent: 0,
      yPercent: 0,
      duration: 0.6,
      ease: 'power2.out',
    },
    0.95,
  );

  // Midpoint callback while upcoming diamond is approaching center
  tl.add(() => {
    onMidpoint?.();
  }, 1.25);

  // ── 5. Upcoming project expands from diamond to full screen (1.55 → 2.30s) ──
  tl.to(
    upcomingEl,
    {
      clipPath: POLYGON_FULL,
      duration: 0.75,
      ease: 'power3.inOut',
    },
    1.55,
  );

  tl.to(
    upcomingMedia,
    {
      scale: 1,
      duration: 0.75,
      ease: 'power3.inOut',
    },
    1.55,
  );

  // ── 6. Upcoming info enters (1.90 → 2.50s) with stagger ──
  if (upcomingInfoEl) {
    const infoItems = upcomingInfoEl.querySelectorAll('.stagger-item');
    if (infoItems.length > 0) {
      tl.fromTo(
        infoItems,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power2.out',
        },
        1.9,
      );
    } else {
      tl.to(
        upcomingInfoEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
        },
        1.9,
      );
    }
  }

  return tl;
};

// ─── Marquee ─────────────────────────────────────────────────────────────────

/**
 * Initialises an infinite marquee tween.
 * The trackEl must contain two identical copies of the content (side by side).
 * xPercent -50 = one copy width (seamless loop).
 *
 * @returns The GSAP tween (call .kill() in cleanup)
 */
export const initMarquee = (
  trackEl: HTMLElement,
  direction: 'ltr' | 'rtl',
  durationSecs: number,
): gsap.core.Tween => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    gsap.set(trackEl, { xPercent: 0 });
    // Return a paused no-op tween
    return gsap.to({}, { duration: 0 });
  }

  const fromX = direction === 'rtl' ? -50 : 0;
  const toX = direction === 'rtl' ? 0 : -50;

  return gsap.fromTo(
    trackEl,
    { xPercent: fromX },
    {
      xPercent: toX,
      duration: durationSecs,
      ease: 'none',
      repeat: -1,
    },
  );
};
