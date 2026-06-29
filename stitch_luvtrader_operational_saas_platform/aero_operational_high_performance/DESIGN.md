---
name: Aero-Operational High-Performance
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#444651'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#757682'
  outline-variant: '#c5c5d3'
  surface-tint: '#4059aa'
  primary: '#00236f'
  on-primary: '#ffffff'
  primary-container: '#1e3a8a'
  on-primary-container: '#90a8ff'
  inverse-primary: '#b6c4ff'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#5d0004'
  on-tertiary: '#ffffff'
  tertiary-container: '#87000a'
  on-tertiary-container: '#ff8b80'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b6c4ff'
  on-primary-fixed: '#00164e'
  on-primary-fixed-variant: '#264191'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ab'
  on-tertiary-fixed: '#410002'
  on-tertiary-fixed-variant: '#93000b'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  swa-gold: '#FFC439'
  aviation-navy: '#01356F'
  status-active: '#10B981'
  slate-text: '#4F4F4F'
  sky-tint: '#7A9DB1'
typography:
  headline-xl:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Outfit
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
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-tabular:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-desktop: 40px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is engineered for the high-stakes, fast-moving environment of airline schedule management. The aesthetic is **Modern Corporate with Glassmorphic accents**, blending the reliability of aviation instrumentation with the sleekness of high-end SaaS. 

The brand personality is "SWA-proud": efficient, high-performance, and deeply professional. The UI focuses on rapid information processing and clarity, utilizing a "Flight Deck" metaphor where data is organized into logical, translucent modules that sit above a clean, atmospheric background.

The design style leverages:
- **Glassmorphism:** To maintain a sense of depth and lightness in data-heavy screens.
- **Precision UI:** High-fidelity data displays that mimic modern cockpit avionics.
- **High-Contrast Signaling:** Using a dedicated palette to communicate operational status instantly.

## Colors

The palette is rooted in a "Deep Aviation Navy" to establish authority and trust, supported by a "Vibrant Flight Blue" for primary actions and brand energy.

- **Primary & Secondary:** Used for branding, primary navigation, and core interactive elements.
- **Southwest Red:** Reserved for critical alerts, "Clear Board" actions, and brand-defining accents.
- **Warm Gold:** Employed for premium features, highlighting "Watch" lists, and celebratory states.
- **Functional Neutrals:** A Slate Background (#F8FAFC) ensures the UI remains airy and legible, while Slate Text (#4F4F4F) reduces eye strain during long operational shifts.

## Typography

The typography system creates a distinction between **structural branding** and **operational data**.

- **Outfit** is used for all headlines to provide a modern, "flight-ready" geometric feel. It conveys speed and forward motion.
- **Inter** is the workhorse for all body copy, data tables, and labels. Its high x-height and neutral character ensure maximum legibility when viewing complex flight schedules and shift details.
- **Data-Specific Styles:** A semi-bold Inter variant is used for tabular data to ensure numbers and flight codes are easily scannable at a glance.

## Layout & Spacing

The layout utilizes a **12-column fixed-width grid** for desktop to maintain the precision required for operational dashboards, transitioning to a fluid single-column layout for mobile.

- **Dashboard Rhythm:** Components are spaced using a strict 8px base unit. 
- **Information Density:** While the design is "premium," it avoids excessive whitespace in data areas to minimize scrolling.
- **Mobile Reflow:** For flight attendants on the go, data tables should reflow into card-based views on mobile, ensuring "Clearing" actions remain accessible via large thumb-friendly zones.

## Elevation & Depth

This design system uses **Glassmorphism** to create a layered, "Heads-Up Display" (HUD) effect.

- **Base Layer:** The light Slate Background (#F8FAFC).
- **Surface Layer:** White surfaces with 90% opacity and a 12px backdrop blur.
- **Outlines:** Instead of heavy shadows, surfaces use a 1px inner stroke (#FFFFFF) to simulate a glass edge and a very soft, diffused ambient shadow (4% opacity Navy) to provide lift.
- **High Elevation:** Actionable overlays (modals/drawers) use a more pronounced backdrop blur (20px) to focus the user on the task at hand.

## Shapes

A consistent **12px radius (Rounded)** is applied to all cards, buttons, and input fields. This softened geometry balances the "technical" feel of the aviation data with a user-friendly, approachable interface. 

- **Interactive Elements:** Use the standard 8px-12px range.
- **Status Badges:** Use a "Pill" shape (fully rounded) to distinguish them from structural components.
- **Progress Steppers:** Connect rounded nodes with thin, sleek lines to represent flight paths.

## Components

### Buttons & Controls
- **Primary Action:** Solid "Vibrant Flight Blue" with white text. Subtle 10% darken on hover.
- **Critical Action:** Southwest Red with a "glass" sheen for "Clear Board" buttons.
- **Role Switcher:** A tactile toggle with a Navy track and a White/Gold thumb to switch between "Flight Attendant" and "Admin/Scheduler" views.

### High-Fidelity Data Tables
- Header rows in Deep Navy with white text.
- Row zebra-striping using 50% opacity Sky Tint.
- Cell padding is tight (12px vertical) to maximize data visibility.

### Status Badges
- **Active Watch:** Warm Gold background with dark text; pulsing animation for high priority.
- **Pending:** Sky Tint with Navy text.
- **Cleared:** Solid "Status-Active" green with white text.

### Glassmorphic Cards
- Applied to dashboard widgets. Features a 1px border (#E2E8F0) and the 12px backdrop blur. Titles in Outfit Semi-bold.

### Progress Steppers
- Visualizes the "Clearing" process. Completed steps use Flight Blue; the current step uses a Gold halo effect.