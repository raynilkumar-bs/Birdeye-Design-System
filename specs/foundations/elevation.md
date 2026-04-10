# Elevation

## Overview

The Aero elevation system uses shadows to create visual depth and hierarchy. The shadow scale defines four semantic elevation levels (xs, sm, md, lg) that correspond to different component contexts and interaction states. Shadows are consistent across web and mobile platforms and are applied through CSS custom properties or native shadow systems.

## Shadow Scale

The elevation system defines a scale of shadows, each with specific optical depth and use cases:

| Token | Box Shadow Value | Blur | Spread | Opacity | Use Case |
|-------|-------------------|------|--------|---------|----------|
| `--shadow-xs` | `0 2px 12px 1px rgba(33,33,33,0.06)` | 12px | 1px | 6% | At-rest cards, subtle elevation |
| `--shadow-sm` | `0 4px 8px rgba(33,33,33,0.18)` | 8px | 0 | 18% | Hover states, interactive elevation |
| `--shadow-md` | `0 10px 24px rgba(33,33,33,0.20)` | 24px | 0 | 20% | Dropdowns, popovers, menus |
| `--shadow-lg` | `0 20px 34px rgba(33,33,33,0.16)` | 34px | 0 | 16% | Modals, dialogs, elevated surfaces |

## Interactive Shadow Tokens

Additional shadow tokens for specific interaction patterns:

| Token | Box Shadow Value | Blur | Opacity | Use Case |
|-------|-------------------|------|---------|----------|
| `--shadow-hover` | `0 4px 12px rgba(0,0,0,0.12)` | 12px | 12% | Card hover, element hover states |
| `--shadow-press` | `0 2px 4px rgba(33,33,33,0.12)` | 4px | 12% | Pressed/active state, reduced elevation |
| `--shadow-focus` | `0 0 0 4px rgba(66,165,245,0.25)` | 0 | 25% | Focus ring, keyboard navigation |

## Shadow Elevation Mapping

Match shadow intensity to component elevation and context:

### Level 0 (No Shadow)
**Use Case**: Flat surfaces, no elevation

| Element | Usage |
|---------|-------|
| Background | Page background, primary surface |
| Text | Inline text, labels, captions |
| Flat button | Tertiary buttons, de-emphasized actions |

### Level 1 (--shadow-xs)
**Use Case**: At-rest state, subtle elevation

| Element | Shadow | Context |
|---------|--------|---------|
| Card | `--shadow-xs` | Content cards at rest |
| Surface | `--shadow-xs` | Subtle background surfaces |
| List item | `--shadow-xs` | Optional, for visual separation |

### Level 2 (--shadow-sm)
**Use Case**: Interactive states, hover elevation

| Element | Shadow | Context |
|---------|--------|---------|
| Card hover | `--shadow-hover` | Card hover state |
| Button hover | `--shadow-sm` | Raised button hover |
| Surface hover | `--shadow-sm` | Interactive surface hover |
| Swatches | `--shadow-hover` | Product/color swatch hover |

### Level 3 (--shadow-md)
**Use Case**: Floating UI, overlay surfaces

| Element | Shadow | Context |
|---------|--------|---------|
| Dropdown menu | `--shadow-md` | Select menus, floating actions |
| Popover | `--shadow-md` | Tooltip menus, popovers |
| Flyout | `--shadow-md` | Sidebar, navigation menus |
| Sheet | `--shadow-md` | Bottom sheets, side panels |

### Level 4 (--shadow-lg)
**Use Case**: Maximum elevation, modal contexts

| Element | Shadow | Context |
|---------|--------|---------|
| Modal | `--shadow-lg` | Dialog boxes, modals |
| Dialog | `--shadow-lg` | Full-screen dialogs |
| Fullscreen sheet | `--shadow-lg` | Elevated full-screen surfaces |
| Splash screen | `--shadow-lg` | On-boarding, splash overlays |

## Platform-Specific Implementation

### Web (CSS)

```css
/* At-rest card */
box-shadow: var(--shadow-xs);

/* Hover state */
box-shadow: var(--shadow-hover);
transition: box-shadow var(--duration-normal) var(--easing-default);

/* Modal/Dialog */
box-shadow: var(--shadow-lg);
```

### Android (Jetpack Compose)

```kotlin
// Material elevation (Compose automatically translates to shadow)
elevation = 1.dp        // --shadow-xs
elevation = 4.dp        // --shadow-sm
elevation = 8.dp        // --shadow-md
elevation = 16.dp       // --shadow-lg

// Or direct shadow:
shadowElevation = 1.dp
```

### iOS (SwiftUI)

```swift
// Using shadow modifier
.shadow(color: Color(red: 33/255, green: 33/255, blue: 33/255, opacity: 0.06), 
        radius: 12, x: 0, y: 2)
```

## Usage Guidelines

### Do's

- Always use `--shadow-N` tokens for elevation
- Apply appropriate shadow level to match visual hierarchy
- Use shadows to create depth and distinguish overlay surfaces
- Transition shadows smoothly during interactive state changes
- Test shadow appearance against all background colors
- Combine shadows with radius for cohesive elevation
- Use shadows to indicate clickability and interactivity
- Apply consistent shadows across component families

### Don'ts

- Never hardcode shadow values (box-shadow: 0 4px 8px, etc.)
- Don't apply multiple shadows to a single element without clear intent
- Don't use shadows on text or very small elements
- Don't apply `--shadow-lg` to elements smaller than 200px
- Don't combine shadows with other depth techniques (layering, opacity)
- Don't animate shadow-only transitions (pair with color, scale, or position)
- Don't use shadows as the only indicator of interactivity (pair with color or scale)
- Don't apply high-blur shadows to high-contrast elements (reduces legibility)

## Shadow Interactions

### Hover to Pressed State Transition

```css
/* At rest */
box-shadow: var(--shadow-xs);

/* Hover */
box-shadow: var(--shadow-hover);

/* Pressed */
box-shadow: var(--shadow-press);

/* Transition */
transition: box-shadow var(--duration-normal) var(--easing-default);
```

### Focus State Shadow

```css
/* Keyboard focus with shadow ring */
box-shadow: var(--shadow-focus);
outline: none;
```

### Lifted State (On Hover)

```css
/* At rest */
box-shadow: var(--shadow-xs);
transform: translateY(0);

/* Lifted (hover) */
box-shadow: var(--shadow-sm);
transform: translateY(-2px);

/* Transition */
transition: box-shadow var(--duration-normal) var(--easing-default),
            transform var(--duration-normal) var(--easing-default);
```

## Accessibility Considerations

- Shadows alone should not be used to convey meaning (pair with text or color)
- Ensure sufficient contrast between shadow and background
- Test shadow appearance in low-light and high-light contexts
- Avoid using very dark shadows on dark backgrounds (reduces distinction)
- Provide focus indicators in addition to shadow changes for keyboard users
- Document shadow changes with text labels or color changes for screen readers

## Responsive Shadow Behavior

Shadow intensity should remain consistent across all screen sizes. No responsive adjustments are required—use the same shadow tokens on mobile, tablet, and desktop.

## Related

- [Radius](./radius.md) - Border radius pairs with shadows for elevation
- [Color](./color.md) - Background and overlay colors with shadows
- [Motion](./motion.md) - Transition duration for shadow state changes
- [Spacing](./spacing.md) - Spacing relationships with elevated surfaces
