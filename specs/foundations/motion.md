# Motion

## Overview

The Aero motion system defines transitions, animations, and transforms for interactive states and state changes. The system uses semantic duration and easing tokens to create a consistent, predictable feel across all components. Motion enhances usability by providing visual feedback and guiding user attention through state changes.

## Duration Tokens

All animation durations are defined with semantic names for different interaction types:

| Token | Duration | Use Case |
|-------|----------|----------|
| `--duration-fast` | 0.1s | Immediate feedback, press feedback, quick state changes |
| `--duration-normal` | 0.15s | Standard transitions, hover states, item entrance |
| `--duration-slow` | 0.2s | Expand/collapse animations, moderate transitions |
| `--duration-slower` | 0.3s | Modal open/close, complex animations, page transitions |

## Easing Tokens

Easing functions control the acceleration and deceleration of animations:

| Token | CSS Value | Use Case |
|-------|-----------|----------|
| `--easing-default` | `ease` | Standard animations, most interactions |
| `--easing-in-out` | `ease-in-out` | Smooth start and end, complex animations |

### Easing Details

**ease (default)**: Starts slow, accelerates, then slows down. Optimal for UI interactions.  
**ease-in-out**: Starts slow and ends slow. Suitable for symmetric animations (in/out).

## Transform Tokens

Predefined transforms for common animation effects:

| Token | Value | Use Case |
|-------|-------|----------|
| `--transform-lift` | `translateY(-2px)` | Subtle lift on hover, card elevation |
| `--transform-lift-lg` | `translateY(-4px)` | Larger lift for significant interactions |
| `--transform-press` | `scale(0.97)` | Press feedback, button compression |
| `--transform-none` | `none` | Reset to original state |

## Duration Scale Reference

| Duration | Milliseconds | Interaction Type |
|----------|--------------|-----------------|
| Fast | 100ms | Immediate feedback, keyboard press |
| Normal | 150ms | Standard hover, click response |
| Slow | 200ms | Expand/collapse, modal entrance |
| Slower | 300ms | Full-screen transitions, complex sequences |

## Common Transition Patterns

### Button Hover to Press

```css
/* At rest */
background-color: var(--bg-interactive);
box-shadow: var(--shadow-xs);
transform: var(--transform-none);

/* Hover */
background-color: var(--bg-interactive-hover);
box-shadow: var(--shadow-hover);
transform: var(--transform-lift);

/* Pressed */
background-color: var(--bg-interactive-active);
box-shadow: var(--shadow-press);
transform: var(--transform-press);

/* Transition all changes smoothly */
transition: background-color var(--duration-normal) var(--easing-default),
            box-shadow var(--duration-normal) var(--easing-default),
            transform var(--duration-normal) var(--easing-default);
```

### Card Hover Elevation

```css
/* At rest */
box-shadow: var(--shadow-xs);
transform: translateY(0);

/* Hover */
box-shadow: var(--shadow-sm);
transform: var(--transform-lift);

/* Transition */
transition: box-shadow var(--duration-normal) var(--easing-default),
            transform var(--duration-normal) var(--easing-default);
```

### Expand/Collapse Animation

```css
/* Collapsed state */
max-height: 0;
opacity: 0;
overflow: hidden;

/* Expanded state */
max-height: 500px;
opacity: 1;

/* Smooth transition */
transition: max-height var(--duration-slow) var(--easing-default),
            opacity var(--duration-slow) var(--easing-default);
```

### Modal Entrance

```css
/* Closed state */
opacity: 0;
transform: scale(0.95);
pointer-events: none;

/* Open state */
opacity: 1;
transform: scale(1);
pointer-events: auto;

/* Smooth entrance */
transition: opacity var(--duration-slower) var(--easing-in-out),
            transform var(--duration-slower) var(--easing-in-out);
```

### Fade In/Out

```css
/* Hidden state */
opacity: 0;
visibility: hidden;

/* Visible state */
opacity: 1;
visibility: visible;

/* Smooth transition */
transition: opacity var(--duration-normal) var(--easing-default),
            visibility var(--duration-normal) var(--easing-default);
```

## Component Motion Specifications

### Buttons

| State | Duration | Easing | Effects |
|-------|----------|--------|---------|
| Hover | `--duration-normal` | `--easing-default` | Lift + shadow change |
| Press | `--duration-fast` | `--easing-default` | Scale + shadow reduction |
| Focus | `--duration-normal` | `--easing-default` | Glow + lift |

### Cards

| State | Duration | Easing | Effects |
|-------|----------|--------|---------|
| Hover | `--duration-normal` | `--easing-default` | Lift + shadow elevation |
| Press | `--duration-fast` | `--easing-default` | Scale down slightly |

### Dropdowns/Menus

| State | Duration | Easing | Effects |
|-------|----------|--------|---------|
| Open | `--duration-slow` | `--easing-default` | Scale + fade in |
| Close | `--duration-slow` | `--easing-default` | Scale + fade out |

### Modals/Dialogs

| State | Duration | Easing | Effects |
|-------|----------|--------|---------|
| Open | `--duration-slower` | `--easing-in-out` | Scale + fade in + slide |
| Close | `--duration-slower` | `--easing-in-out` | Scale + fade out + slide |

### Notifications/Toasts

| State | Duration | Easing | Effects |
|-------|----------|--------|---------|
| Enter | `--duration-normal` | `--easing-default` | Slide + fade in |
| Exit | `--duration-normal` | `--easing-default` | Slide + fade out |

## Usage Guidelines

### Do's

- Always use duration and easing tokens for all transitions
- Match duration to interaction importance (faster for small, slower for large)
- Use `--duration-normal` as the default for most interactions
- Combine multiple properties in a single transition (color, shadow, transform)
- Test motion on lower-end devices to ensure smooth performance
- Use motion to provide feedback and guide user attention
- Document animation intent in component specifications
- Prefer transform and opacity changes for performance (GPU-accelerated)

### Don'ts

- Never hardcode durations (0.15s, 200ms, etc.) in components
- Don't animate properties that trigger reflow (width, height, left, right)
- Don't use durations shorter than 0.1s (perceived as jerky)
- Don't use durations longer than 0.3s (perceived as sluggish)
- Don't combine `--transform-press` with `--transform-lift` in the same transition
- Don't animate color changes on low-contrast elements
- Don't use linear easing for UI interactions (feels robotic)
- Don't disable motion without providing reduced-motion alternative
- Don't apply motion to non-interactive elements (can feel distracting)

## Reduced Motion (Accessibility)

Respect user preferences for reduced motion with `prefers-reduced-motion`:

```css
/* Default motion */
transition: transform var(--duration-normal) var(--easing-default);

/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  transition: none;
}
```

Or apply motion only for users who prefer motion:

```css
/* No motion by default */
transition: none;

/* Add motion only if preferred */
@media (prefers-motion: active) {
  transition: transform var(--duration-normal) var(--easing-default);
}
```

## Implementation Examples

### Basic Hover Transition

```css
.button {
  background-color: var(--bg-interactive);
  transition: background-color var(--duration-normal) var(--easing-default);
}

.button:hover {
  background-color: var(--bg-interactive-hover);
}
```

### Combined Property Transition

```css
.card {
  box-shadow: var(--shadow-xs);
  transform: translateY(0);
  transition: 
    box-shadow var(--duration-normal) var(--easing-default),
    transform var(--duration-normal) var(--easing-default);
}

.card:hover {
  box-shadow: var(--shadow-sm);
  transform: var(--transform-lift);
}
```

### Shorthand Transition

```css
.element {
  /* Transition all properties with normal duration and default easing */
  transition: all var(--duration-normal) var(--easing-default);
}
```

### Complex Animation

```css
@keyframes modalEnter {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal {
  animation: modalEnter var(--duration-slower) var(--easing-in-out);
}
```

## Performance Considerations

Prioritize GPU-accelerated properties for smooth animations:

**Fast (GPU-accelerated)**:
- `transform` (scale, translate, rotate)
- `opacity`

**Slow (CPU-intensive, avoid)**:
- `width`, `height`
- `left`, `right`, `top`, `bottom`
- `margin`, `padding`
- `box-shadow` (animating blur/offset)

## Related

- [Color](./color.md) - Color transitions in interactive states
- [Elevation](./elevation.md) - Shadow transitions with motion
- [Radius](./radius.md) - Radius changes with transform animations
- [Spacing](./spacing.md) - Spacing changes during expand/collapse animations
