---
name: Lumina Interiors
colors:
  surface: '#faf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#faf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e8'
  surface-container-highest: '#e3e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3031'
  inverse-on-surface: '#f2f0f0'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1c1c19'
  on-tertiary-container: '#858480'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e5e2dd'
  tertiary-fixed-dim: '#c9c6c2'
  on-tertiary-fixed: '#1c1c19'
  on-tertiary-fixed-variant: '#474743'
  background: '#faf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e3e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-lg:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The design system is built for a high-end interior design studio, prioritizing an atmosphere of quiet luxury, architectural precision, and editorial sophistication. The visual language centers on **Minimalism** with a focus on high-quality typography and intentional negative space to mirror the curated environments the studio creates.

The target audience consists of affluent clients seeking professional, bespoke design services. The UI should evoke a sense of calm, confidence, and timelessness. By utilizing a "less is more" approach, the design system allows high-resolution photography of interior spaces to serve as the primary visual driver, supported by a structured, understated interface.

## Colors

The palette is rooted in warm neutrals to create a welcoming yet sophisticated backdrop.

- **Primary (Deep Charcoal):** Used for primary text, iconography, and structural elements to provide weight and clarity.
- **Secondary (Subtle Gold):** Reserved for high-value accents, active states, and small decorative elements. It should be used sparingly to maintain its premium impact.
- **Tertiary (Champagne):** The primary surface color. It provides a warmer, more sophisticated alternative to pure white, reducing visual fatigue and adding a sense of luxury.
- **Neutral (Soft Greys):** Used for secondary text, borders, and subtle UI backgrounds to create soft hierarchies.

The color mode is strictly **light**, utilizing high-contrast charcoal against champagne surfaces to maintain a clean, professional aesthetic.

## Typography

This design system employs a classic pairing of a high-contrast serif and a geometric sans-serif to bridge the gap between traditional elegance and modern professionalism.

- **Headlines:** Playfair Display is used for all major headings. Its high stroke contrast and elegant serifs communicate editorial authority. Use "display" sizes for hero sections with tight letter spacing.
- **Body:** Montserrat provides a clean, highly legible experience for long-form content. A slightly increased line-height (1.6) is used to enhance the feeling of "breathability."
- **Labels:** Labels and small navigational elements use Montserrat in uppercase with generous letter spacing to evoke the branding found in luxury fashion and architectural journals.

## Layout & Spacing

The layout philosophy follows a **fixed grid** with generous margins to ensure content feels curated rather than crowded. 

- **Desktop:** A 12-column grid with a 1280px max-width. Sections are separated by significant vertical gaps (120px+) to distinguish between different project showcases or service offerings.
- **Mobile:** A 4-column grid with 20px margins. Typography scales down significantly to ensure elegant wrapping of serif headlines.
- **Alignment:** Use asymmetrical layouts for image galleries to create a dynamic, editorial feel, while keeping text blocks strictly aligned to the grid for professional clarity.

## Elevation & Depth

To maintain a minimal and clean aesthetic, this design system avoids heavy shadows. Instead, it utilizes **Tonal Layers** and **Low-contrast Outlines**.

- **Surface Tiers:** Use subtle shifts in background color (e.g., from Tertiary Champagne to a slightly cooler soft grey) to define functional areas.
- **Outlines:** Use 1px solid borders in a soft grey or muted gold for cards and input fields.
- **Shadows:** If depth is required (e.g., for a modal), use an extremely diffused, low-opacity "Ambient Shadow" with a slight warm tint to match the champagne palette. Avoid harsh blacks.

## Shapes

The design system utilizes **Sharp** (0px) corners for all primary UI elements, including buttons, input fields, and image containers. This architectural approach reinforces the studio's commitment to precision, structural integrity, and high-end modernism. Rounded elements should be avoided to maintain a sophisticated, gallery-like appearance.

## Components

- **Buttons:** Primary buttons are solid Charcoal with Champagne text, featuring sharp corners and a 1px Gold border on hover. Secondary buttons use a "Ghost" style—transparent background with a Charcoal 1px border.
- **Inputs:** Text fields are underline-only or have a very light 1px border. Labels should use the uppercase `label-lg` style positioned above the field.
- **Cards:** Project cards use a full-bleed imagery approach. Text overlays should be minimal, using the Secondary Gold for category labels.
- **Chips/Tags:** Used for "Style" or "Service" categories. These should be text-only with a small Gold dot prefix or a very thin Charcoal outline.
- **Lists:** Use generous vertical padding between list items, separated by a 0.5px hairline divider in soft grey.
- **Featured Component (The Portfolio Slider):** A high-impact component with large-scale imagery, using Playfair Display for titles that slightly overlap the image edges for a layered, editorial effect.