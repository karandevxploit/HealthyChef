---
name: "Healthy Chef — Organic Luxury"
description: "An editorial, sunlit organic restaurant design system pairing Warm Ivory surfaces and Deep Forest Green with Playfair Display and Manrope typography."
---

## Overview

Healthy Chef is a premium organic and high-protein restaurant in Janakpuri, New Delhi, built around the philosophy of **Health, Taste & Nutrition**. The design system evokes the feel of an international culinary editorial brand: generous Warm Ivory whitespace, crisp Deep Forest Green typography and primary actions, Fresh Lime Green botanical accents, and Organic Sand tactile surfaces. Every screen is strictly light-themed, relying on natural daylight photography, subtle organic surface layering, and generous negative space rather than heavy borders, artificial gradients, or generic boxed card grids.

## Colors

The palette preserves Healthy Chef's exact brand colors while pairing them with contrast-compliant companion tones for light-mode editorial surfaces:

- **Deep Forest Green (`#173D2B`)**: Primary brand color for headlines, primary buttons, and dark editorial sections (footer and final CTA).
- **Fresh Lime Green (`#A7C957`)**: Botanical accent for fresh highlights, active indicators, and high-contrast accents on dark forest surfaces.
- **Warm Ivory (`#F8F5EC`)**: Primary canvas ground, evoking natural unbleached linen and sunlit paper.
- **Organic Sand (`#D9C5A7`)**: Warm secondary surface and subtle divider tone.
- **Dark Ink (`#18221B`)**: Primary body and UI copy on light surfaces.
- **Pure White (`#FFFFFF`)**: Elevated card surfaces, drawers, and text on Deep Forest Green.

```yaml
colors:
  deep-forest-green: "#173D2B"
  fresh-lime-green: "#A7C957"
  warm-ivory: "#F8F5EC"
  organic-sand: "#D9C5A7"
  dark-ink: "#18221B"
  pure-white: "#FFFFFF"
  primary: "#173D2B"
  on-primary: "#FFFFFF"
  primary-container: "#C2ECD2"
  on-primary-container: "#002113"
  secondary: "#A7C957"
  on-secondary: "#151F00"
  secondary-container: "#DAFE85"
  on-secondary-container: "#263500"
  surface: "#F8F5EC"
  on-surface: "#18221B"
  surface-container-low: "#FEFCF8"
  surface-container: "#F4F1E8"
  surface-container-high: "#E5E2DA"
  surface-variant: "#D9C5A7"
  on-surface-variant: "#414843"
  outline: "#717973"
  outline-variant: "#C9C6BE"
  veg-indicator: "#294E3B"
  non-veg-indicator: "#93000A"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A classic editorial pairing of **Playfair Display** for expressive, high-contrast serif headlines and **Manrope** for clean, geometric body copy, navigation, and bold tabular nutrition statistics.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 70px
    letterSpacing: -1.0px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Manrope"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Manrope"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.15px
  stat-bold:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.3px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop layouts use a 12-column fluid editorial grid constrained to `max-w-7xl` (1280px–1320px inside 1440px viewports) with generous vertical section rhythm (`64px`–`96px`). Mobile layouts (390px) collapse to single-column or horizontal swipeable strips with `20px` horizontal gutters.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin-mobile: 20px
  page-margin-desktop: 64px
```

## Elevation & Depth

Depth is achieved primarily through tonal layering (`warm-ivory` → `surface-container-low` → `pure-white`) and soft, sunlit ambient shadows (`0 20px 50px -12px rgba(23, 61, 43, 0.08)`). Avoid heavy drop shadows, harsh 1px card boxes, or glassmorphic blurs. Hero food bowls and floating ingredients use realistic, diffused directional shadows as if lit by morning sunlight.

## Shapes

Shapes are organic, crisp, and restrained—avoiding bubbly or excessively rounded corners on editorial containers while using clean circular crops for category food photography and pill silhouettes for primary CTAs.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion feels natural, unhurried, and grounded—like plating fresh ingredients. Interactive states respond crisply; drawers and overlays glide smoothly without bounce.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Warm, confident, culinary, and grounded. Speak to real food, fresh ingredients, and satisfying nutrition without clinical diet jargon or exaggerated hype.
- **Capitalisation**: Sentence case for body copy and navigation; Title Case for dish names and primary buttons.
- **Terminology**: Use "Shopping Bag" (not Cart), "Home Delivery" and "Self Pickup", and Indian Rupee formatting (`₹429`) with `tabular-nums`.
- **Action labels**: Verb-led and clear ("Explore Our Menu", "Add to Bag", "Place Order on WhatsApp", "Proceed to Checkout").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
