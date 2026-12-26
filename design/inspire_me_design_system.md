---
name: "Inspire Me Coaching Community"
description: "A grounded, cinematic editorial design system pairing warm stone surfaces, deep charcoal, and muted olive accents with serif headlines and clean neo-grotesque body copy."
---

## Overview

Inspire Me Coaching Community is a personal brand platform for a Human Potential Coach, Public Speaker, and Endurance Runner. The visual language is **Editorial Minimalism** — generous whitespace, deliberate typographic hierarchy, and authentic, cinematic photography that feels grounded, courageous, thoughtful, and human without generic fitness clichés or loud gradients.

The audience includes leaders, founders, professionals, and endurance-minded individuals seeking practical clarity and sustainable personal growth. Every surface balances quiet warmth with decisive contrast.

## Colors

The palette is anchored by the four core brand colors — **Charcoal** (`#1E1E1E`), **Warm White** (`#F5F1E8`), **Stone Grey** (`#B8B8B0`), and **Muted Olive** (`#A3A380`) — supported by tonal neutrals for accessible secondary copy on light surfaces.

- **Charcoal (`#1E1E1E`):** Primary dark canvas, editorial dark sections, and primary ink on light surfaces.
- **Warm White (`#F5F1E8`):** Primary light canvas, editorial cards, and crisp ink on dark surfaces.
- **Stone Grey (`#B8B8B0`):** Hairline borders, muted structural dividers, and secondary copy on dark charcoal surfaces.
- **Muted Olive (`#A3A380`):** Primary action buttons, active navigation indicators, and restrained highlights. Paired with Charcoal ink (`#1E1E1E`) for high legibility.

```yaml
colors:
  charcoal: "#1E1E1E"
  warm-white: "#F5F1E8"
  stone-grey: "#B8B8B0"
  muted-olive: "#A3A380"
  surface: "#F5F1E8"
  on-surface: "#1E1E1E"
  surface-alt: "#EAE5DA"
  on-surface-muted: "#605F54"
  surface-dark: "#1E1E1E"
  on-surface-dark: "#F5F1E8"
  on-surface-dark-muted: "#B8B8B0"
  primary: "#A3A380"
  on-primary: "#1E1E1E"
  primary-hover: "#939371"
  outline: "#B8B8B0"
  outline-dark: "#48473D"
```

## Typography

A classic editorial pairing: **Playfair Display** brings quiet authority and human warmth to display headlines and pull-quotes, while **Instrument Sans** delivers crisp, modern legibility for body copy, navigation, and structured labels. **Source Code Pro** is reserved for tabular metrics and distance/time figures where needed.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The site uses a **Fixed-Max-Width Grid** (`1280px` outer container with `12` columns on desktop, collapsing cleanly to `1` column on mobile) with generous vertical breathing room between sections (`96px` on desktop, `64px` on mobile). Internal component spacing uses a strict `4px` / `8px` base scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **tonal contrast and hairline borders** rather than drop shadows. Sections alternate deliberately between Warm White (`#F5F1E8`) and Charcoal (`#1E1E1E`) to create natural chapter breaks. Cards rely on `1px` Stone Grey (`#B8B8B0`) borders or subtle Warm White tonal shifts (`#EAE5DA`) with zero heavy shadows and zero glassmorphism or backdrop blurs.

## Shapes

Architectural and restrained. Containers, photography frames, and editorial cards use subtle `4px` to `8px` corners; primary and secondary CTA buttons use crisp `4px` corners to reinforce a grounded, editorial character rather than pill-shaped consumer app tropes.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, deliberate, and restrained. Interactive controls respond crisply (`150ms`), while subtle hover transitions on editorial links and cards feel calm and measured (`250ms`). All transitions animate only `opacity`, `color`, and `transform`, honoring `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Grounded, courageous, thoughtful, optimistic, and human. Inspire without exaggeration, hype, or fitness-industry buzzwords.
- **Capitalisation:** Sentence case for section headlines and body copy; Title Case for primary navigation items and key CTA buttons.
- **Action Labels:** Clear, inviting verb phrases such as *Book a 15-Minute Free Consultation*, *Explore My Journey*, and *Read Full Story*.
- **Numbers:** Tabular numerals (`tabular-nums`) for endurance milestones such as `100 km` and session durations (`15-Minute`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
