---
name: "Sriboga Festival 2027 - Wheatopia"
description: "Vibrant, warm, and energetic festival design system for Sriboga Festival 2027 (culinary, community, and Sriboga Run ticketing)."
---

## Overview

**Sriboga Festival 2027: The World of Wheatopia** blends the warmth of a community culinary bazaar with the high energy of a city fun run. The visual language is vibrant, playful, youthful, and trustworthy—anchored by warm cream surfaces, energetic burnt orange and golden yellow accents, and deep navy ink for crisp legibility and checkout clarity. Rounded cards, soft tinted shadows, and clear typographic hierarchy keep the landing experience festive while making the Sriboga Run ticketing flow effortless.

## Colors

The palette uses a vibrant Burnt Orange primary for primary calls to action and festival energy, paired with Warm Amber secondary, Golden Yellow and Crimson Red festival accents, and Deep Navy tertiary for high-contrast structure and ticketing trust.

- **Primary:** Energetic Burnt Orange (`#A33900` / `#CC4900`) for primary CTAs, active step indicators, and Sriboga Run highlights.
- **Secondary & Festival Accents:** Warm Amber (`#904D00` / `#FE932C`), Festival Yellow (`#FACC15`), and Festival Red (`#E11D48`) for badges, countdown highlights, and celebratory moments.
- **Tertiary / Navy Balance:** Deep Navy (`#0F172A` / `#515C71`) for dark hero overlays, sticky header contrast, and footer structure.
- **Surfaces:** Warm Cream (`#FFF8F6` / `#FFFDF7`) for airy, appetizing page backgrounds with crisp white (`#FFFFFF`) elevated cards.

```yaml
colors:
  festival-yellow: "#FACC15"
  festival-red: "#E11D48"
  festival-navy: "#0F172A"
  festival-cream: "#FFFDF7"
  success: "#16A34A"
  on-success: "#272727"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#D97706"
  on-warning: "#2A2A2A"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#A33900"
    on-primary: "#FFFFFF"
    primary-container: "#CC4900"
    on-primary-container: "#FFFBFF"
    secondary: "#904D00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FE932C"
    on-secondary-container: "#663500"
    tertiary: "#515C71"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#6A758A"
    on-tertiary-container: "#FEFCFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#261813"
    surface: "#FFF8F6"
    surface-dim: "#EFD4CB"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1EC"
    surface-container: "#FFE9E2"
    surface-container-high: "#FEE2D9"
    surface-container-highest: "#F8DDD4"
    on-surface: "#261813"
    surface-variant: "#FFDBCE"
    on-surface-variant: "#5A4138"
    outline: "#8E7166"
    outline-variant: "#E2BFB2"
    inverse-surface: "#3D2D27"
    inverse-on-surface: "#FFEDE7"
    inverse-primary: "#FFB599"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB599"
    on-primary: "#5A1C00"
    primary-container: "#F66018"
    on-primary-container: "#401100"
    secondary: "#FFB77D"
    on-secondary: "#4D2600"
    secondary-container: "#D97707"
    on-secondary-container: "#3C1C00"
    tertiary: "#BCC7DE"
    on-tertiary: "#263143"
    tertiary-container: "#8691A7"
    on-tertiary-container: "#162132"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1D100B"
    on-background: "#F8DDD4"
    surface: "#1D100B"
    surface-dim: "#1D100B"
    surface-bright: "#46352F"
    surface-container-lowest: "#170B07"
    surface-container-low: "#261813"
    surface-container: "#2B1C17"
    surface-container-high: "#362621"
    surface-container-highest: "#42312B"
    on-surface: "#F8DDD4"
    surface-variant: "#5A4138"
    on-surface-variant: "#E2BFB2"
    outline: "#A98A7E"
    outline-variant: "#5A4138"
    inverse-surface: "#F8DDD4"
    inverse-on-surface: "#3D2D27"
    inverse-primary: "#A73A00"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Alatsi** delivers bold, expressive festival headlines with punchy geometric character. **Radio Canada Big** handles body copy, form labels, and navigation with warm, modern clarity. **Red Hat Mono** formats countdown timers, ticket numbers, order IDs, and tabular currency.

```yaml
typography:
  display-lg:
    fontFamily: "Alatsi"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alatsi"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Alatsi"
    fontSize: 42px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Alatsi"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Alatsi"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Alatsi"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Alatsi"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Alatsi"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Radio Canada Big"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Radio Canada Big"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop layouts use a centered max-width container (`1240px`) with a 12-column responsive grid and generous section breathing room (`64px`–`80px` vertical rhythm). Mobile and tablet layouts collapse multi-column grids cleanly to 1–2 columns with `16px`–`24px` page margins on an 8px spacing scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on warm tonal surface layering (`surface` -> `surface-container-low` -> `surface-container-lowest`) paired with subtle warm-tinted ambient shadows (`0 8px 24px -4px rgba(38, 24, 19, 0.08)`) and crisp `outline-variant` borders for interactive cards and checkout summaries.

## Shapes

Friendly, approachable rounded corners unify the playful festival personality across buttons, activity cards, ticket tiers, and e-ticket boarding passes.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel snappy and uplifting. Buttons and cards lift subtly on hover (`translateY(-2px)`), FAQ accordions and step transitions ease smoothly, and all animations respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Energetic, welcoming, and clear. Celebratory on the landing page ("Celebrate the Joy of Food & Community"), reassuring and transparent during ticketing ("Data contoh untuk simulasi prototype").
- **Capitalisation:** Title Case for main section headings and CTAs; Sentence case for descriptions, form helpers, and FAQ answers.
- **Numbers & Dates:** Indonesian Rupiah (`Rp 150.000`) and tabular numerals (`tabular-nums`) for all prices, countdowns, and ticket IDs.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
