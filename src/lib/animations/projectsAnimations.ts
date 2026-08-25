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

/**
 * Creates a pinned scroll trigger for the Projects section.
 * The section is pinned while the user scrolls through (projectCount - 1)
 * viewport-heights worth of scroll distance, one per additional project.
 *
 * The ScrollTrigger instance is STABLE — it is never recreated on re-render.
 * The onIndexChange callback is called via a ref pattern to avoid stale closures.
 *
 * @returns cleanup function (kills the trigger)
 */
export const createProjectScrollTrigger = (
  sectionEl: HTMLElement,
  projectCount: number,
  onIndexChange: (index: number) => void,
): (() => void) => {
  registerScrollTrigger();

  if (projectCount <= 1) return () => {};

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

  return () => {
    st.kill();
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

// ─── Shape / Geometric Transition ────────────────────────────────────────────

/**
 * Runs the diamond-shape transition inspired by Codrops ShapesSlideshow.
 * The shape element should be centered in the viewport and sized to cover it.
 *
 * @param shapeEl       The diamond shape container element (display:none initially)
 * @param onMidpoint    Called when the shape fully covers the screen — update project here
 * @param onComplete    Called when the shape has exited — re-enable UI here
 */
export const runShapeTransition = (
  shapeEl: HTMLElement,
  onMidpoint: () => void,
  onComplete: () => void,
): gsap.core.Timeline => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    onMidpoint();
    onComplete();
    return gsap.timeline();
  }

  gsap.set(shapeEl, { display: 'flex', scale: 0, opacity: 1 });

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(shapeEl, { display: 'none', scale: 0 });
      onComplete();
    },
  });

  tl.to(shapeEl, {
    scale: 1,
    duration: 0.42,
    ease: 'power3.in',
    onComplete: onMidpoint,
  }).to(shapeEl, {
    scale: 0,
    duration: 0.42,
    ease: 'power3.out',
  });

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
