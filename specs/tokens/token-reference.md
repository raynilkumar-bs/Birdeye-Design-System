# Token Reference Guide

This document serves as the single source of truth for all CSS variables (tokens) defined in the Aero Design System. Each token is mapped to its resolved value and usage guidelines.

---

## 1. Semantic Colors

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--color-text-primary` | #1a1a1a | Primary text color for body copy, headings, and main content. Highest contrast for readability. |
| `--color-text-secondary` | #666666 | Secondary text for labels, captions, and supporting information. Lower contrast than primary. |
| `--color-text-tertiary` | #999999 | Tertiary text for hints, placeholders, and de-emphasized content. Lowest contrast for disabled states. |
| `--color-text-inverse` | #ffffff | Text on dark backgrounds. Use with dark backgrounds (e.g., `--color-bg-inverse`). |
| `--color-text-interactive` | #0066cc | Text for interactive elements like links and buttons. Use for hover/active states when appropriate. |
| `--color-text-error` | #cc0000 | Text for error messages, validation alerts, and destructive actions. |
| `--color-text-warning` | #ff8800 | Text for warning messages and caution indicators. |
| `--color-text-success` | #00aa00 | Text for success messages and positive indicators. |
| `--color-bg-primary` | #ffffff | Primary background for main content areas and default states. |
| `--color-bg-secondary` | #f5f5f5 | Secondary background for sidebar, panels, and grouped content. Subtle contrast to primary. |
| `--color-bg-tertiary` | #ebebeb | Tertiary background for inactive states, sub-sections, and low-emphasis areas. |
| `--color-bg-inverse` | #1a1a1a | Dark background for high-contrast content (e.g., hero sections, dark mode). Use with `--color-text-inverse`. |
| `--color-bg-interactive` | #0066cc | Background for primary buttons and interactive elements. |
| `--color-bg-interactive-hover` | #0052a3 | Hover state for interactive backgrounds. Darker than default interactive. |
| `--color-bg-error` | #fff0f0 | Light background for error regions and validation states. Pair with `--color-text-error`. |
| `--color-bg-warning` | #fff8f0 | Light background for warning regions. Pair with `--color-text-warning`. |
| `--color-bg-success` | #f0fff0 | Light background for success regions. Pair with `--color-text-success`. |
| `--color-border-default` | #d0d0d0 | Default border color for containers, input fields, and dividers. |
| `--color-border-light` | #e5e5e5 | Light border for subtle dividers and backgrounds. Less emphasis than default. |
| `--color-border-dark` | #999999 | Dark border for emphasis and strong visual separation. |
| `--color-border-interactive` | #0066cc | Border color for focused/active interactive elements. |
| `--color-border-error` | #cc0000 | Border color for error states and invalid inputs. |

---

## 2. Spacing

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--space-0` | 0px | No spacing. Use for removing default margins/padding or zero gaps. |
| `--space-1` | 2px | Micro spacing for very tight relationships. Rarely used; reserved for special cases. |
| `--space-2` | 4px | Extra tight spacing. Used for badges, small icons, and minimal gaps. |
| `--space-3` | 6px | Tight spacing between related elements (e.g., icon + label). |
| `--space-4` | 8px | Default tight spacing. Standard gap between related items in lists, grids. |
| `--space-5` | 12px | Small spacing. Common for form elements, button padding. |
| `--space-6` | 16px | Medium spacing. Standard margin around content blocks and sections. |
| `--space-7` | 20px | Larger spacing. Use between major sections or groups. |
| `--space-8` | 24px | Large spacing. Standard margin between distinct page sections. |
| `--space-9` | 32px | Extra-large spacing. Use between major layout regions. |
| `--space-10` | 40px | Extra-large spacing for significant breaks between content groups. |
| `--space-11` | 48px | Page-level spacing. Margin around main content containers. |
| `--space-12` | 56px | Extra spacing for prominent section breaks. |
| `--space-13` | 64px | Large layout spacing for hero sections and major breaks. |
| `--space-14` | 72px | Extra-large layout spacing for page-level breaks. |
| `--space-15` | 80px | Large gap between major page regions. |
| `--space-16` | 96px | Extra-large page spacing for prominent sections. |

---

## 3. Typography

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--font-family` | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif | Default system font stack. Use for all body text and general content. Fallback through web-safe fonts to sans-serif. |
| `--font-weight-light` | 300 | Light weight. Use for subtle, de-emphasized text. |
| `--font-weight-regular` | 400 | Regular weight. Use for body copy and standard text. Default for most content. |
| `--font-weight-medium` | 500 | Medium weight. Use for subheadings, labels, and emphasis. |
| `--font-weight-semibold` | 600 | Semibold weight. Use for section headings and strong emphasis. |
| `--font-weight-bold` | 700 | Bold weight. Use for primary headings and maximum emphasis. |
| `--text-xs` | 0.75rem / 12px | Extra-small text. Use for captions, badges, and footnotes. |
| `--text-sm` | 0.875rem / 14px | Small text. Use for secondary labels and helper text. |
| `--text-base` | 1rem / 16px | Base text size. Default for body copy and regular paragraphs. |
| `--text-lg` | 1.125rem / 18px | Large text. Use for emphasis and subheadings. |
| `--text-xl` | 1.25rem / 20px | Extra-large text. Use for section headings. |
| `--text-2xl` | 1.5rem / 24px | 2X large text. Use for page headings. |
| `--text-3xl` | 1.875rem / 30px | 3X large text. Use for hero headings. |
| `--text-4xl` | 2.25rem / 36px | 4X large text. Use for prominent page titles. |
| `--leading-tight` | 1.2 | Tight line height (120%). Use for headings and dense content. |
| `--leading-normal` | 1.5 | Normal line height (150%). Default for body text and paragraphs. |
| `--leading-relaxed` | 1.75 | Relaxed line height (175%). Use for long-form content and accessibility. |
| `--tracking-tight` | -0.02em | Tight letter spacing. Use for headlines and emphasis. |
| `--tracking-normal` | 0em | Normal letter spacing. Default for body text. |
| `--tracking-wide` | 0.04em | Wide letter spacing. Use for labels, acronyms, and visual emphasis. |

---

## 4. Border Radius

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--radius-none` | 0px | No border radius. Use for sharp corners (e.g., some card styles). |
| `--radius-sm` | 2px | Small radius. Use for subtle rounding on contained elements. |
| `--radius-base` | 4px | Default radius. Standard rounding for buttons, inputs, and cards. |
| `--radius-md` | 6px | Medium radius. Use for larger components and softer appearance. |
| `--radius-lg` | 8px | Large radius. Use for modals, dropdowns, and prominent containers. |
| `--radius-xl` | 12px | Extra-large radius. Use for large cards and hero sections. |
| `--radius-full` | 9999px | Full radius (pill shape). Use for badges, avatars, and circular buttons. |

---

## 5. Elevation

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--shadow-none` | none | No shadow. Use for flat, minimal designs. |
| `--shadow-xs` | 0px 1px 2px rgba(0, 0, 0, 0.05) | Extra-small shadow. Subtle elevation for slight depth. |
| `--shadow-sm` | 0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px rgba(0, 0, 0, 0.06) | Small shadow. Standard shadow for contained elements and cards. |
| `--shadow-base` | 0px 4px 6px rgba(0, 0, 0, 0.1), 0px 2px 4px rgba(0, 0, 0, 0.06) | Default shadow. Use for elevated cards, buttons, and overlays. |
| `--shadow-md` | 0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05) | Medium shadow. Use for modals, popovers, and prominent elevation. |
| `--shadow-lg` | 0px 20px 25px rgba(0, 0, 0, 0.1), 0px 10px 10px rgba(0, 0, 0, 0.04) | Large shadow. Use for floating panels and high-emphasis overlays. |
| `--shadow-xl` | 0px 25px 50px rgba(0, 0, 0, 0.25) | Extra-large shadow. Use for dropdown menus and floating UI elements. |
| `--shadow-inset` | inset 0px 2px 4px rgba(0, 0, 0, 0.06) | Inset shadow. Use for sunken or pressed button states. |

---

## 6. Z-Index

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--z-hide` | -1 | Hidden layer. Use to hide elements behind their parent. |
| `--z-base` | 0 | Base layer. Default stacking context for normal elements. |
| `--z-dropdown` | 100 | Dropdown layer. Use for dropdown menus and select lists. |
| `--z-sticky` | 200 | Sticky layer. Use for sticky headers and floating toolbars. |
| `--z-fixed` | 300 | Fixed layer. Use for fixed headers and navigation. |
| `--z-modal-backdrop` | 400 | Modal backdrop layer. Use for dark overlay behind modals. |
| `--z-modal` | 500 | Modal layer. Use for modals and dialogs. |
| `--z-popover` | 600 | Popover layer. Use for tooltips and popovers above modals. |
| `--z-notification` | 700 | Notification layer. Use for toast notifications and alerts. |

---

## 7. Motion

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--duration-fastest` | 75ms | Fastest animation duration. Use for simple, quick transitions (opacity, color). |
| `--duration-faster` | 100ms | Faster duration. Use for quick interactions and feedback. |
| `--duration-fast` | 150ms | Fast duration. Standard for most interactive transitions. |
| `--duration-normal` | 200ms | Normal duration. Default for component animations. |
| `--duration-slow` | 300ms | Slow duration. Use for complex transitions and emphasis. |
| `--duration-slower` | 500ms | Slower duration. Use for page transitions and large-scale animations. |
| `--duration-slowest` | 700ms | Slowest duration. Use for hero animations and major transitions. |
| `--easing-linear` | linear | Linear easing. Constant speed. Use for progress bars and mechanical animations. |
| `--easing-in` | ease-in | Ease-in curve. Acceleration from rest. Use for exiting animations. |
| `--easing-out` | ease-out | Ease-out curve. Deceleration to rest. Use for entering animations. |
| `--easing-in-out` | ease-in-out | Ease-in-out curve. Smooth acceleration and deceleration. Default for most animations. |
| `--easing-bounce` | cubic-bezier(0.68, -0.55, 0.265, 1.55) | Bounce easing. Use for playful, elastic animations. |
| `--easing-elastic` | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Elastic easing. Similar to bounce for snappy feedback. |
| `--transform-scale-sm` | scale(0.95) | Small scale. Use for slight zoom on hover/active. |
| `--transform-scale-md` | scale(1.05) | Medium scale. Use for emphasis and focus states. |
| `--transform-scale-lg` | scale(1.1) | Large scale. Use for prominent zoom effects. |
| `--transform-translate-xs` | translateY(2px) | Extra-small translate. Subtle shift for micro-interactions. |
| `--transform-translate-sm` | translateY(4px) | Small translate. Standard for button press effects. |
| `--transform-translate-md` | translateY(8px) | Medium translate. Use for visible transitions. |

---

## 8. Sizing

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--size-xs` | 20px | Extra-small size. Use for small icons and compact components. |
| `--size-sm` | 24px | Small size. Use for button icons and smaller UI elements. |
| `--size-base` | 32px | Base size. Standard for form inputs and medium icons. |
| `--size-md` | 40px | Medium size. Use for larger buttons and prominent icons. |
| `--size-lg` | 48px | Large size. Use for large buttons and major UI components. |
| `--size-xl` | 56px | Extra-large size. Use for large icons and spacious components. |
| `--size-2xl` | 64px | 2X large size. Use for extra-large buttons and sections. |
| `--size-3xl` | 80px | 3X large size. Use for hero elements and major sections. |
| `--size-4xl` | 96px | 4X large size. Use for large containers and prominent sections. |

---

## 9. Opacity

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--opacity-0` | 0 | Completely transparent. Use for hidden elements. |
| `--opacity-10` | 0.1 | 10% opacity. Use for very subtle backgrounds or borders. |
| `--opacity-20` | 0.2 | 20% opacity. Use for light overlays and disabled states. |
| `--opacity-30` | 0.3 | 30% opacity. Use for semi-transparent dividers. |
| `--opacity-40` | 0.4 | 40% opacity. Use for emphasis and hover states. |
| `--opacity-50` | 0.5 | 50% opacity. Use for balanced transparency. |
| `--opacity-60` | 0.6 | 60% opacity. Use for semi-opaque layers. |
| `--opacity-70` | 0.7 | 70% opacity. Use for visible but transparent elements. |
| `--opacity-80` | 0.8 | 80% opacity. Use for slight transparency on text/elements. |
| `--opacity-90` | 0.9 | 90% opacity. Use for nearly-opaque elements. |
| `--opacity-100` | 1 | Completely opaque. Default for most elements. |

---

## 10. Borders

| Token | Resolved Value | Description / When to Use |
|-------|---|---|
| `--border-none` | none | No border. Use for borderless elements. |
| `--border-thin` | 1px solid var(--color-border-default) | Thin border. Standard for inputs, cards, and containers. |
| `--border-base` | 2px solid var(--color-border-default) | Default border. Use for emphasis and separation. |
| `--border-thick` | 3px solid var(--color-border-default) | Thick border. Use for strong visual emphasis. |
| `--border-thin-interactive` | 1px solid var(--color-border-interactive) | Thin interactive border. Use for focused inputs and active states. |
| `--border-base-interactive` | 2px solid var(--color-border-interactive) | Default interactive border. Standard for active focus states. |
| `--border-thin-error` | 1px solid var(--color-border-error) | Thin error border. Use for invalid inputs. |
| `--border-base-error` | 2px solid var(--color-border-error) | Default error border. Standard for validation failure states. |

---

## Token Naming Convention

The Aero Design System uses a two-layer token architecture to balance flexibility and consistency:

### Layer 1: Design Tokens (--ds-*)
These are primitive values that define the foundation of the design system:
- Colors (base hues, shades)
- Spacing scale (2px increments)
- Typography scale (font sizes, weights)
- Motion values (durations, easings)
- Elevations (shadow definitions)

### Layer 2: Semantic Tokens (--color-*, --space-*, etc.)
These are semantic aliases that describe **intended use** rather than raw values:
- `--color-text-primary`: Primary text (maps to a specific color token)
- `--space-4`: Tight spacing (maps to 8px)
- `--shadow-sm`: Small elevation (maps to a specific shadow definition)

**Benefits:**
- **Consistency**: Semantic names encourage consistent usage across components
- **Maintainability**: Change a design principle once, update everywhere
- **Accessibility**: Semantic names make intent clear to developers
- **Flexibility**: Swap implementations (e.g., light/dark mode) without updating component code

**Usage Rule:**
Always use **Layer 2 (semantic) tokens** in component CSS. Only use Layer 1 tokens when defining the semantic tokens themselves.

Example:
```css
/* ✗ Don't do this in component CSS */
.button {
  background-color: #0066cc;
}

/* ✓ Do this */
.button {
  background-color: var(--color-bg-interactive);
}
```
