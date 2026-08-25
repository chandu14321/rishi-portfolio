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

// ─── Fullscreen Codrops Slide Transition ─────────────────────────────────────

/**
 * Codrops ShapesSlideshow-inspired overlapping slide transition for the Fullscreen project viewer.
 *
 * Current and upcoming slides exist simultaneously during the transition.
 * Wrapper controls vertical translateY and clipPath (aperture contraction/expansion).
 * Inner media controls opposing translateY (parallax depth).
 * Text exits at t=0 and upcoming text enters staggered around t=0.9.
 *
 * Total duration: ~2.3 seconds.
 */
export const runFullscreenSlideTransition = (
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

  // Finding inner media within wrapper
  const currentMedia = currentEl.querySelector<HTMLElement>('.slide-media') || currentEl;
  const upcomingMedia = upcomingEl.querySelector<HTMLElement>('.slide-media') || upcomingEl;

  const currentInfoYEnd = isNext ? -20 : 20;
  const upcomingInfoYStart = isNext ? 20 : -20;

  const clipInitial = 'inset(8% 5% 8% 5% round 0px)';
  const clipFinal = 'inset(0% 0% 0% 0% round 0px)';

  // Kill existing tweens
  gsap.killTweensOf([currentEl, currentMedia, upcomingEl, upcomingMedia]);
  if (currentInfoEl) gsap.killTweensOf(currentInfoEl);
  if (upcomingInfoEl) gsap.killTweensOf(upcomingInfoEl);

  // Initial States
  gsap.set(currentEl, {
    yPercent: 0,
    clipPath: clipFinal,
    visibility: 'visible',
    zIndex: 1,
  });
  gsap.set(currentMedia, {
    yPercent: 0,
  });

  gsap.set(upcomingEl, {
    yPercent: isNext ? 100 : -100,
    clipPath: clipInitial,
    visibility: 'visible',
    zIndex: 2,
  });
  gsap.set(upcomingMedia, {
    yPercent: isNext ? -30 : 30,
  });

  if (currentInfoEl) {
    gsap.set(currentInfoEl, { opacity: 1, y: 0 });
  }
  if (upcomingInfoEl) {
    gsap.set(upcomingInfoEl, { opacity: 0, y: upcomingInfoYStart });
  }

  const tl = gsap.timeline({
    onComplete: () => {
      // Clean reset
      gsap.set(upcomingEl, {
        yPercent: 0,
        clipPath: clipFinal,
        zIndex: 1,
      });
      gsap.set(upcomingMedia, { yPercent: 0 });
      if (upcomingInfoEl) gsap.set(upcomingInfoEl, { opacity: 1, y: 0 });

      onComplete?.();
    },
  });

  // t=0.00: Current slide exits
  tl.to(
    currentEl,
    {
      yPercent: isNext ? -100 : 100,
      clipPath: clipInitial,
      duration: 1.9,
      ease: 'power3.inOut',
    },
    0,
  );

  // Opposing parallax on current media
  tl.to(
    currentMedia,
    {
      yPercent: isNext ? 30 : -30,
      duration: 1.9,
      ease: 'power3.inOut',
    },
    0,
  );

  // Current info exits
  if (currentInfoEl) {
    tl.to(
      currentInfoEl,
      {
        opacity: 0,
        y: currentInfoYEnd,
        duration: 0.6,
        ease: 'power2.in',
      },
      0,
    );
  }

  // t=0.10: Upcoming slide enters (overlapping)
  tl.to(
    upcomingEl,
    {
      yPercent: 0,
      clipPath: clipFinal,
      duration: 2.1,
      ease: 'power3.inOut',
    },
    0.1,
  );

  tl.to(
    upcomingMedia,
    {
      yPercent: 0,
      duration: 2.1,
      ease: 'power3.inOut',
    },
    0.1,
  );

  // Midpoint callback around t=1.05s
  tl.add(() => {
    onMidpoint?.();
  }, 1.05);

  // t=0.90: Upcoming info enters with stagger
  if (upcomingInfoEl) {
    const infoItems = upcomingInfoEl.querySelectorAll('.stagger-item');
    if (infoItems.length > 0) {
      tl.fromTo(
        infoItems,
        { opacity: 0, y: upcomingInfoYStart },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power2.out',
        },
        0.9,
      );
    } else {
      tl.to(
        upcomingInfoEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power2.out',
        },
        0.9,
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
