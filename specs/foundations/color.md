# Color

## Overview

The Aero color system defines a comprehensive palette of semantic and primitive color tokens. The system uses a 6-family approach (Blue, Red, Purple, Green, Gray, Yellow) with a consistent 900-to-10 scale (darkest to lightest). All colors support transparency overlays for dark and light states. The system enforces semantic naming to ensure consistent application across all components and platforms.

## Color Families and Scale

### Primitive Scale

Each color family follows a numbered scale from 900 (darkest) to 10 (lightest):

| Scale | Usage |
|-------|-------|
| 900 | Darkest shade, high contrast |
| 800 | Dark tones |
| 700 | Dark-medium tones |
| 600 | Medium-dark tones |
| 500 | Mid tone (primary hue) |
| 400 | Medium-light tones |
| 300 | Light-medium tones |
| 200 | Light tones |
| 100 | Very light tones |
| 10 | Lightest shade |

**Gray Scale Special**: Gray includes an additional `0` value (`#ffffff`) for pure white backgrounds.

### Color Families

| Family | Primary Use |
|--------|------------|
| Blue | Primary actions, interactive states, links |
| Red | Destructive actions, alerts, errors |
| Purple | Secondary actions, highlights, accents |
| Green | Success states, confirmations, positive feedback |
| Gray | Text, backgrounds, borders, neutral UI |
| Yellow | Warnings, cautions, informational states |

## Transparency & Overlay System

The system includes dark and light overlays for visual depth and interactive feedback:

| Opacity | Use Case |
|---------|----------|
| 8% | Subtle backgrounds, very light overlays |
| 12% | Hover states on light backgrounds |
| 16% | Focus states, subtle elevation |
| 20% | Pressed states, moderate depth |
| 24% | Disabled states, reduced emphasis |
| 32% | Medium depth overlays |
| 40% | Strong visual separation |
| 60% | High-contrast overlays |
| 80% | Very dark overlays, strong emphasis |

Example: `blue-500-12` = Blue 500 at 12% opacity

## Semantic Color Tokens

All components must use semantic tokens rather than primitive colors. Semantic tokens maintain consistency and enable theming.

### Text Tokens

| Token | Primitive | Use Case |
|-------|-----------|----------|
| `--text-primary` | gray-900 | Primary body text, high contrast |
| `--text-secondary` | gray-100 | Secondary text, reduced emphasis |
| `--text-tertiary` | gray-60 | Tertiary text, minimal emphasis |
| `--text-inverse` | gray-0 | Text on dark backgrounds |
| `--text-interactive` | blue-500 | Links, interactive text |
| `--text-success` | green-600 | Success messages, positive feedback |
| `--text-warning` | yellow-700 | Warning messages, cautions |
| `--text-error` | red-600 | Error messages, destructive actions |

### Background Tokens

| Token | Primitive | Use Case |
|-------|-----------|----------|
| `--bg-primary` | gray-0 | Main application background |
| `--bg-secondary` | gray-10 | Secondary surfaces, cards |
| `--bg-tertiary` | gray-20 | Tertiary surfaces, sections |
| `--bg-interactive` | blue-100 | Interactive element backgrounds |
| `--bg-interactive-hover` | blue-200 | Hover state backgrounds |
| `--bg-interactive-active` | blue-300 | Active/pressed state backgrounds |
| `--bg-success` | green-100 | Success background contexts |
| `--bg-warning` | yellow-100 | Warning background contexts |
| `--bg-error` | red-100 | Error background contexts |
| `--bg-disabled` | gray-40 | Disabled component backgrounds |
| `--bg-overlay` | gray-900-60 | Modal overlays, dark overlays |

### Border Tokens

| Token | Primitive | Use Case |
|-------|-----------|----------|
| `--border-default` | gray-40 | Standard borders, dividers |
| `--border-light` | gray-20 | Subtle borders, soft dividers |
| `--border-strong` | gray-100 | High-contrast borders |
| `--border-interactive` | blue-300 | Interactive element borders, focus states |
| `--border-error` | red-400 | Error state borders |
| `--border-warning` | yellow-400 | Warning state borders |
| `--border-success` | green-400 | Success state borders |

## Usage Guidelines

### Do's

- Always use semantic tokens in component implementations
- Use primitive colors only in token definition files
- Combine text, background, and border tokens to create accessible contrast
- Use transparency overlays for interactive states (hover, press, focus)
- Apply color families semantically (blue for primary, red for destructive, etc.)
- Test all color combinations against WCAG AA contrast requirements (4.5:1 for text)
- Use --text-primary and --bg-primary as the default text/background pairing

### Don'ts

- Never use raw hex values in components (#ff0000, etc.)
- Don't mix primitive colors and semantic tokens in the same component
- Don't apply multiple color families to a single interactive element
- Don't use color alone to convey meaning (pair with iconography or text)
- Don't apply transparency overlays to semantic tokens (use primitive values only)
- Don't hardcode opacity values (use the predefined transparency scale)
- Don't invert contrast without testing accessibility (WCAG AA minimum)

## Platform-Specific Notes

### Web (CSS)

Use CSS custom properties with the `--` prefix:

```css
color: var(--text-primary);
background-color: var(--bg-interactive);
border: 1px solid var(--border-default);
```

### Android (Jetpack Compose)

Use color resource identifiers:

```kotlin
color = colorResource(id = R.color.text_primary)
backgroundColor = colorResource(id = R.color.bg_interactive)
```

### iOS (SwiftUI)

Use named color assets:

```swift
Color("TextPrimary")
Color("BgInteractive")
```

## Font Recommendations

The Aero color system pairs with **Roboto** font family for web and Android, and **SF Pro** for iOS. Typography specifications are detailed in the [Typography spec](./typography.md).

## Accessibility Considerations

All semantic color tokens are tested to meet WCAG AA standards (4.5:1 contrast ratio for body text, 3:1 for large text and UI components). When creating custom color combinations, always verify contrast using approved accessibility tools.

## Related

- [Typography](./typography.md) - Font families and sizes
- [Elevation](./elevation.md) - Shadow system
- [Motion](./motion.md) - Transition and animation system
