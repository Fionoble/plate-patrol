---
name: Mint & Slate Nutrition
colors:
  surface: '#f8fafb'
  surface-dim: '#d8dadb'
  surface-bright: '#f8fafb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f5'
  surface-container: '#eceeef'
  surface-container-high: '#e6e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#3d4a3e'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#eff1f2'
  outline: '#6c7b6d'
  outline-variant: '#bbcbbb'
  surface-tint: '#006d37'
  primary: '#006d37'
  on-primary: '#ffffff'
  primary-container: '#2ecc71'
  on-primary-container: '#005027'
  inverse-primary: '#4ae183'
  secondary: '#4b6076'
  on-secondary: '#ffffff'
  secondary-container: '#cce2fc'
  on-secondary-container: '#50657b'
  tertiary: '#53625c'
  on-tertiary: '#ffffff'
  tertiary-container: '#a7b6af'
  on-tertiary-container: '#3a4842'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6bfe9c'
  primary-fixed-dim: '#4ae183'
  on-primary-fixed: '#00210c'
  on-primary-fixed-variant: '#005228'
  secondary-fixed: '#cfe5ff'
  secondary-fixed-dim: '#b3c9e2'
  on-secondary-fixed: '#051d30'
  on-secondary-fixed-variant: '#34495e'
  tertiary-fixed: '#d6e6de'
  tertiary-fixed-dim: '#bacac3'
  on-tertiary-fixed: '#111e1a'
  on-tertiary-fixed-variant: '#3c4a44'
  background: '#f8fafb'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  headline-xl:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 1.5rem
  margin-mobile: 1rem
  margin-desktop: 2.5rem
  stack-sm: 0.5rem
  stack-md: 1rem
  stack-lg: 2rem
---

## Brand & Style

This design system is built on a **Modern Corporate** aesthetic with a focus on wellness and precision. The brand personality is professional, trustworthy, and tech-forward, avoiding the overly playful tropes of consumer fitness apps in favor of a clean, clinical, yet inviting interface. 

The style utilizes high-quality typography and a generous application of white space to reduce cognitive load during data entry and tracking. It leans into a "Soft Minimalist" approach—where depth is communicated through subtle layered shadows and precise color accents rather than heavy decorative elements. The goal is to evoke a sense of clarity, health, and structured progress.

## Colors

The palette is anchored by "Vitality Mint," a vibrant green that symbolizes health and action. This is balanced by "Professional Slate," which provides the necessary weight and authority for data-heavy views.

- **Primary (Vitality Mint):** Used for primary actions, success states, and progress indicators.
- **Secondary (Professional Slate):** Reserved for text, iconography, and navigational structure to ensure a grounded feel.
- **Tertiary (Mint Tint):** A very soft wash of the primary color used for subtle backgrounds, card fills, and hover states to maintain a cohesive theme.
- **Surface & Background:** A "Crisp White" (#FFFFFF) is the primary canvas, supported by a "Cool Neutral" (#F8FAFB) for secondary background sections to create soft contrast.

## Typography

This design system employs a dual-font strategy to balance character with utility. 

**Manrope** is used for headlines to provide a modern, refined, and slightly technical feel. Its geometric nature scales beautifully and adds a "premium" touch to data summaries.

**Inter** is the workhorse for all body text and UI labels. It is chosen for its exceptional legibility at small sizes, particularly critical for nutritional labels and ingredient lists. 

Weight is used purposefully: Semi-bold for information hierarchy and Regular for standard reading. Tracking is tightened slightly on large headlines to maintain a cohesive, "tech-forward" look.

## Layout & Spacing

The layout utilizes a **Fluid Grid** approach based on an 8px spacing scale to ensure mathematical harmony. 

- **Desktop:** A 12-column grid with 24px (1.5rem) gutters. Content is centered with generous side margins to reinforce the "clean" aesthetic.
- **Mobile:** A 4-column grid with 16px (1rem) margins. Components reflow to a single column, with critical actions (like "Add Meal") often floating or pinned for easy access.
- **Spacing Philosophy:** Use "Stack" spacing for vertical rhythm. "Stack-lg" is used between major sections, while "Stack-sm" is used to group labels with their corresponding inputs or data points.

## Elevation & Depth

Visual hierarchy is established through **Ambient Shadows** and tonal layering. 

The design avoids harsh lines, instead using soft, diffused shadows with a slight slate-tinted hex code (#34495E at 8-12% opacity) to lift cards from the background. 
- **Level 1 (Surface):** The main background, flat.
- **Level 2 (Cards/Containers):** Elevated by a subtle 4px blur shadow. This is the primary home for content.
- **Level 3 (Modals/Popovers):** Elevated by a 16px blur shadow with a slightly wider spread to indicate temporary focus.

Backdrop blurs (10px - 15px) are used selectively on fixed navigation bars to maintain context of the content scrolling beneath them.

## Shapes

The design system utilizes a **Rounded** shape language (Level 2). 

Standard UI elements (buttons, input fields) use a 0.5rem (8px) radius, providing a "friendly but professional" feel that is softer than sharp corners but more structured than pill shapes. 

Large containers and dashboard cards use a more pronounced 1rem (16px) radius to create a distinct visual "nest" for information. This softer approach to containers contrasts with the precise typography to maintain the health-tech balance.

## Components

- **Buttons:** Primary buttons use a solid Mint green fill with white text. Secondary buttons use a Slate outline or a soft Mint Tint background. All buttons have 0.5rem corners and a subtle lift on hover.
- **Input Fields:** Use a Cool Neutral background with a Slate label. On focus, the border transitions to Mint Green with a soft outer glow.
- **Cards:** The foundational element for nutrition data. Cards are white with a Level 2 shadow and 1rem corner radius. They should feature generous internal padding (1.5rem).
- **Chips & Tags:** Used for dietary labels (e.g., "Keto," "High Protein"). These use the Pill-shaped (Level 3) radius and soft Mint or Slate tinted backgrounds with high-contrast text.
- **Progress Rings:** Used for daily macro tracking. These feature a thick stroke weight with rounded caps, using Mint for progress and a light Slate-grey for the track.
- **Lists:** Ingredient or meal lists should use subtle 1px dividers in a very light neutral, ensuring high contrast between the Slate text and White background.