# Design System Specification: Rishi Charan Portfolio

> **Awwwards-Level Editorial & Motion Design System**  
> Tailored for high-impact visual storytelling, kinetic typography, tactile micro-interactions, and accessible UI/UX.

---

## 1. Design Vision & Philosophy

The design merges **monumental brutalist typography** with **tactile editorial realism** and **cutting-edge WebGL/GSAP kinetics**:
- **Architectural Precision**: Fixed graph-paper grid modularity (51.2px units) paired with wrinkled paper crease overlays.
- **Physical Device Craft**: High-fidelity iPhone 16 Pro chassis with 3D cylindrical kinetic typography.
- **Continuous Performance**: 60fps smooth hardware-accelerated animations, zero-layout-shift typography, persistent slot-buffered video transitions.
- **Inclusive Accessibility**: Strict WCAG AA contrast compliance, keyboard focus rings (`focus-visible`), readable typographic hierarchy, and reduced-motion fallbacks.

---

## 2. Color System & Design Tokens

### 2.1 Palette Overview

| Token Name | HEX / Value | Role & Usage | Contrast Ratio |
| :--- | :--- | :--- | :--- |
| **Paper Base** | `#EDE8E1` / `#FFFFFF` | Global root page surface, paper texture blend | Surface (Light) |
| **Deep Ink** | `#120605` / `#0B0B0B` | Primary headlines, hero wordmark, high-emphasis text | **14.8 : 1** (AAA) |
| **Body Charcoal** | `#2D2524` | Narrative body copy, descriptions, article text | **9.6 : 1** (AAA) |
| **Muted Ink** | `#5A5250` | Secondary dates, metadata, institution subtitles | **4.9 : 1** (AA) |
| **Racing Red** | `#DD0200` | Primary CTA accents, interactive hover glows, active arrows | Accent / Action |
| **Racing Red Hover**| `#B90100` | Hover state for interactive buttons | Accent |
| **Black Cherry** | `#55100D` | Dark buttons, card backdrops, depth layers | Dark Accent |
| **Alabaster Grey** | `#D9D9D9` | High-contrast text on dark slides and media overlays | **12.4 : 1** (AAA) |
| **Dark Grid Invert**| `rgba(255,255,255,0.07)`| Subtle white graph grid lines on dark textures | Decorative |
| **Light Grid** | `#D7D7D7` | Architecture graph grid lines on light paper | Decorative |

```css
:root {
  /* Brand Accents */
  --color-racing-red: #DD0200;
  --color-racing-red-hover: #B90100;
  --color-black-cherry: #55100D;

  /* Neutrals */
  --color-ink-primary: #120605;
  --color-ink-body: #2D2524;
  --color-ink-muted: #5A5250;
  --color-paper-light: #EDE8E1;
  --color-alabaster-grey: #D9D9D9;

  /* Borders & Grids */
  --color-border-light: rgba(18, 6, 5, 0.12);
  --color-border-dark: rgba(255, 255, 255, 0.15);
  --color-grid-line: #D7D7D7;
}
```

---

## 3. Typography Scale & Hierarchy

### 3.1 Font Families

- **Display Headline**: `Archivo`, `Unbounded`, `Syne` (Weight: `900 Black`, `fontStretch: 125%`, Tight negative tracking `-0.075em` to `-0.085em`).
- **Extended Titles**: `Archivo` / `Unbounded` (Weight: `700 Bold`, `fontStretch: 125%`, `letterSpacing: -0.01em`).
- **Body & Editorial**: `Plus Jakarta Sans`, `-apple-system`, `sans-serif` (Weight: `400 Regular` / `600 SemiBold`, `line-height: 1.6–1.75`).
- **Technical & Meta**: `Space Mono`, monospace (Weight: `400` / `700`, `letterSpacing: 0.12em–0.2em`).
- **Handwritten Signature**: `Caveat`, cursive (Weight: `700 Bold`, smooth stroke dynamics).

### 3.2 Typographic Scale

| Level | Size (Desktop / Mobile) | Line Height | Tracking | Weight | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `clamp(56px, 12vw, 164px)` | `0.82` | `-0.085em` | 900 | Hero wordmark (`PORTFOLIO`) |
| **H1 Section** | `clamp(48px, 8vw, 112px)` | `0.88` | `-0.04em` | 900 | Section master titles (`HELLO`) |
| **H2 Section** | `clamp(32px, 4.5vw, 54px)` | `0.9` | `-0.035em` | 900 | Subsections (`EDUCATION`, `SKILLS`) |
| **Slide Heading** | `clamp(28px, 3.6vw, 54px)` | `1.05` | `-0.075em` | 900 | Fullscreen case study titles |
| **Subtitle / Subhead**| `18px – 22px` | `1.25` | `-0.01em` | 700 | Introductions, job titles |
| **Body Primary** | `16px – 17px` | `1.65` | `0` | 400 | Editorial narrative paragraphs |
| **Meta Category** | `11.5px – 13px` | `1.2` | `0.16em` | 700 | Uppercase category tags |
| **Mono Chips** | `11px – 12px` | `1.0` | `0.14em` | 500 | Software/tool chips (`Ps`, `Pr`, `Ae`) |

---

## 4. Button Anatomy & Interactive States

All interactive elements follow a tactile, physical affordance model with active depression and distinct keyboard focus indicators.

### 4.1 Tactile Glass Pill Button
- **Default**: `bg-black/60 backdrop-blur-md border border-white/20 text-[#D9D9D9] px-4.5 py-2.5 rounded-full shadow-lg`
- **Hover**: `bg-[#DD0200] border-[#DD0200] text-white shadow-[0_0_20px_rgba(221,2,0,0.5)]`
- **Active / Press**: `scale-95 transition-transform duration-75`
- **Focus-Visible**: `outline-none ring-2 ring-[#DD0200] ring-offset-2 ring-offset-black`
- **Disabled**: `opacity-30 cursor-not-allowed`

### 4.2 Minimal Tag / Tool Chip
- **Default**: `bg-white/5 border border-white/15 text-[#D9D9D9] px-2.5 py-1 rounded-sm text-xs font-mono tracking-wider`
- **Hover**: `bg-white/10 border-white/30`

### 4.3 Audio Toggle Pill
- **Default**: `p-2.5 rounded-full bg-black/80 text-white border border-white/20 backdrop-blur-md shadow-lg`
- **Hover**: `bg-[#DD0200] text-white`
- **Active**: `scale-95`
- **Focus-Visible**: `ring-2 ring-[#DD0200] ring-offset-2 ring-offset-black`

---

## 5. Component Anatomy & Layout Rules

### 5.1 Hero Composition
- **Graph Grid**: 51.2px square modular grid with crumpled paper texture overlay.
- **Editorial Subtitles**: Top row flush-aligned with the outer boundaries of the main `PORTFOLIO` wordmark.
- **Stylized Silhouette**: Integrated tightly between `F` and `L` with a 30% visual scale boost.
- **Handwritten Annotation**: Casual marker arrow curving to the chin with vector signature.

### 5.2 Projects Section & iPhone 16 Pro Showcase
- **Layout**: 60% Left Stage (Mockup & Media), 40% Right Interactive List.
- **iPhone Frame**: Titanium chassis with Dynamic Island, OLED screen radius (44px), glass specular glare.
- **3D Kinetic Typography**:
  - **Desktop**: Reveals on hover at top crown (`radius: 200px`, 16 `TAP` words in `#DD0200`).
  - **Mobile**: Always-active continuous 3D ring anchored to the top-right corner edge (`radius: 115px`, 10 `TAP` words).
- **Fullscreen Diamond Portal**:
  - 1.8s diagonal diamond polygon clip-path reveal.
  - **2-Slot Ping-Pong Architecture**: Prevents video resets on slide navigation.
  - Interactive Before/After compare slider with audio unmute toggle.

### 5.3 About Section Grid
- **Column 1**: Viewfinder crop tool with photo corners and rule-of-thirds dashed lines.
- **Column 2**: Kinetic text reveal for bio, philosophy, and education credentials.
- **Column 3**: 3-column software skill badges (`72px` rounded-2xl cards with bespoke brand accents) and career experience timeline.

### 5.4 Music Turntable Controller
- **Vinyl Disc**: Continuous CSS spin with real album artwork.
- **Tonearm**: Dynamic GSAP angle engagement (active angle when playing, rest angle when paused).
- **Accessibility**: ARIA label, keyboard Enter/Space controls, focus ring.

---

## 6. Motion & Animation Principles

| Animation Type | Ease | Duration | Purpose |
| :--- | :--- | :--- | :--- |
| **Entrance Stagger** | `power4.out` | 1.1s – 1.4s | Hero typography & portrait build |
| **Diamond Portal** | `power3.inOut`| 1.6s – 1.8s | Fullscreen project transition |
| **3D Tube Rotation** | `none` (linear) | 9s – 12s | Continuous Y-axis kinetic typography |
| **Hover Transitions**| `power2.out` | 0.25s – 0.4s | Button glows, image scale, text fade |
| **Marquee Loop** | `none` (linear) | 10s – 12s | Infinite seamless text loop |

### Accessibility Motion Fallback
Whenever `(prefers-reduced-motion: reduce)` is detected:
- Continuous loops (marquees, 3D rotations, vinyl disc) are paused.
- GSAP transitions degrade to instantaneous alpha cross-fades (`duration: 0.01s`).

---

## 7. Quality & Verification Standards

- **0 Linter Errors**: Strict TypeScript compliance and canonical Tailwind v4 utility classes.
- **Contrast Check**: All body copy meets or exceeds WCAG 2.1 AA ratio (minimum 4.5:1).
- **Zero Layout Shift (CLS = 0)**: Fixed aspect ratio media containers and non-shifting hover states.
- **Cross-Browser Seamlessness**: Native scrollbars hidden cleanly (`scrollbar-width: none`, `::-webkit-scrollbar: none`).
