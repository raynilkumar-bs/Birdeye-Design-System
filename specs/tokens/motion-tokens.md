# Motion Tokens

## Overview
Motion tokens define durations, easing functions, and transforms used to create purposeful, consistent animations and transitions throughout the Aero Design System. These tokens ensure a cohesive interactive experience that respects user preferences and accessibility standards.

## Layer 1 — Primitives (--ds-*)

### Duration Tokens
| Token | Value | Use Case | Notes |
|---|---|---|---|
| --ds-duration-fast | 0.1s | Micro interactions | Quick feedback, instant responses |
| --ds-duration-normal | 0.15s | Standard transitions | Default animation speed |
| --ds-duration-slow | 0.2s | Emphasis animations | More noticeable transitions |
| --ds-duration-slower | 0.3s | Extended animations | Page transitions, large movements |

### Easing Tokens
| Token | Value | Curve Type | Use Case | Notes |
|---|---|---|---|---|
| --ds-easing-default | ease | Ease-in-out | Default transitions | Natural, web-standard easing |
| --ds-easing-in-out | ease-in-out | Ease-in-out | Smooth bidirectional motion | In and out acceleration |
| --ds-easing-in | ease-in | Ease-in | Entering animations | Accelerating motion |
| --ds-easing-out | ease-out | Ease-out | Exiting animations | Decelerating motion |
| --ds-easing-linear | linear | Linear | Constant speed | Use sparingly, feels mechanical |

### Transform Tokens
| Token | Value | Use Case | Notes |
|---|---|---|---|
| --ds-transform-lift | translateY(-2px) | Hover elevation | Subtle upward movement on hover |
| --ds-transform-lift-lg | translateY(-4px) | Strong elevation | More pronounced upward movement |
| --ds-transform-press | scale(0.97) | Pressed state | Button press feedback |
| --ds-transform-press-sm | scale(0.98) | Subtle press | Minimal press feedback |

## Layer 2 — Semantic Aliases

### Duration Aliases
| Token | References | Fallback | When to Use |
|---|---|---|---|
| --duration-fast | --ds-duration-fast | 0.1s | Quick feedback, micro interactions |
| --duration-normal | --ds-duration-normal | 0.15s | Standard transitions (default) |
| --duration-slow | --ds-duration-slow | 0.2s | Emphasis, noticeable animations |
| --duration-slower | --ds-duration-slower | 0.3s | Extended transitions, page changes |

### Easing Aliases
| Token | References | Fallback | When to Use |
|---|---|---|---|
| --easing-default | --ds-easing-default | ease | All transitions by default |
| --easing-in-out | --ds-easing-in-out | ease-in-out | Bidirectional motion |
| --easing-in | --ds-easing-in | ease-in | Entering the viewport |
| --easing-out | --ds-easing-out | ease-out | Exiting the viewport |
| --easing-linear | --ds-easing-linear | linear | Constant speed animations |

### Transform Aliases
| Token | References | Fallback | When to Use |
|---|---|---|---|
| --transform-lift | --ds-transform-lift | translateY(-2px) | Hover state elevation |
| --transform-lift-lg | --ds-transform-lift-lg | translateY(-4px) | Strong elevation feedback |
| --transform-press | --ds-transform-press | scale(0.97) | Button press/click feedback |
| --transform-press-sm | --ds-transform-press-sm | scale(0.98) | Subtle press feedback |

## Usage Examples

### Hover Transitions
```css
/* Standard hover transition */
.interactive-element {
  transition: all var(--duration-normal, 0.15s) var(--easing-default, ease);
  box-shadow: var(--shadow-xs);
  transform: translateY(0);
}

.interactive-element:hover {
  box-shadow: var(--shadow-sm);
  transform: var(--transform-lift, translateY(-2px));
}

/* Button hover with elevation */
.button {
  padding: var(--space-4, 8px) var(--space-8, 16px);
  background-color: var(--color-bg-interactive);
  transition: all var(--duration-normal, 0.15s) var(--easing-default, ease);
}

.button:hover {
  background-color: var(--color-bg-interactive-hover);
  transform: var(--transform-lift, translateY(-2px));
  box-shadow: var(--shadow-hover);
}
```

### Press/Active States
```css
/* Button pressed state */
.button:active {
  transform: var(--transform-press, scale(0.97));
  transition: transform var(--duration-fast, 0.1s) var(--easing-default, ease);
}

/* Subtle press feedback */
.icon-button:active {
  transform: var(--transform-press-sm, scale(0.98));
  transition: transform var(--duration-fast, 0.1s) var(--easing-default, ease);
}
```

### Fade Transitions
```css
/* Fade in animation */
.fade-in {
  animation: fadeIn var(--duration-normal, 0.15s) var(--easing-in, ease-in) forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Fade out animation */
.fade-out {
  animation: fadeOut var(--duration-normal, 0.15s) var(--easing-out, ease-out) forwards;
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
```

### Slide Transitions
```css
/* Slide in from left */
.slide-in-left {
  animation: slideInLeft var(--duration-normal, 0.15s) var(--easing-out, ease-out) forwards;
}

@keyframes slideInLeft {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Slide out to right */
.slide-out-right {
  animation: slideOutRight var(--duration-normal, 0.15s) var(--easing-in, ease-in) forwards;
}

@keyframes slideOutRight {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}
```

### Scale Transitions
```css
/* Scale up on hover */
.scale-hover {
  transition: transform var(--duration-normal, 0.15s) var(--easing-default, ease);
  transform: scale(1);
}

.scale-hover:hover {
  transform: scale(1.05);
}

/* Scale on focus (focus ring alternative) */
.focus-scale:focus {
  transform: scale(1.02);
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
```

### Modal/Dialog Transitions
```css
/* Modal slide in and fade */
.modal {
  animation: modalSlideIn var(--duration-slow, 0.2s) var(--easing-out, ease-out) forwards;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Modal exit animation */
.modal.closing {
  animation: modalSlideOut var(--duration-slow, 0.2s) var(--easing-in, ease-in) forwards;
}

@keyframes modalSlideOut {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(20px);
  }
}
```

### Loading Spinner
```css
/* Spinning loader */
.spinner {
  animation: spin var(--duration-slower, 0.3s) var(--easing-linear, linear) infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
```

### Color Transitions
```css
/* Color change on hover */
.color-hover {
  background-color: var(--color-bg-primary);
  transition: background-color var(--duration-normal, 0.15s) var(--easing-default, ease);
}

.color-hover:hover {
  background-color: var(--color-bg-secondary);
}

/* Multiple property transitions */
.multi-transition {
  transition: 
    background-color var(--duration-normal, 0.15s) var(--easing-default, ease),
    color var(--duration-normal, 0.15s) var(--easing-default, ease),
    transform var(--duration-normal, 0.15s) var(--easing-default, ease);
}
```

### Accessibility: Reduced Motion
```css
/* Respect user motion preferences */
@media (prefers-reduced-motion: reduce) {
  /* Disable all animations for users who prefer reduced motion */
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  /* Maintain visual feedback while respecting motion preference */
  .button:hover {
    background-color: var(--color-bg-interactive-hover);
    /* Keep color change, remove motion */
  }
}
```

## Migration Guide

Replace hardcoded animation values with motion tokens:

| Old Code | New Token | Use Case |
|---|---|---|
| `transition: all 0.1s ease;` | `transition: all var(--duration-fast, 0.1s) var(--easing-default, ease);` | Quick feedback |
| `transition: all 0.15s ease;` | `transition: all var(--duration-normal, 0.15s) var(--easing-default, ease);` | Standard transition |
| `transition: all 0.2s ease;` | `transition: all var(--duration-slow, 0.2s) var(--easing-default, ease);` | Emphasis animation |
| `transition: all 0.3s ease;` | `transition: all var(--duration-slower, 0.3s) var(--easing-default, ease);` | Extended animation |
| `transition-timing-function: ease;` | `transition-timing-function: var(--easing-default, ease);` | Default easing |
| `transition-timing-function: ease-in-out;` | `transition-timing-function: var(--easing-in-out, ease-in-out);` | Bidirectional motion |
| `transform: translateY(-2px);` | `transform: var(--transform-lift, translateY(-2px));` | Hover elevation |
| `transform: translateY(-4px);` | `transform: var(--transform-lift-lg, translateY(-4px));` | Strong elevation |
| `transform: scale(0.97);` | `transform: var(--transform-press, scale(0.97));` | Button press feedback |
| `transform: scale(0.98);` | `transform: var(--transform-press-sm, scale(0.98));` | Subtle press feedback |

### Migration Steps

1. **Audit animations:** Find all `transition` and `animation` declarations
2. **Categorize durations:** Identify which duration category fits each animation
3. **Update CSS:** Replace with motion token variables with fallbacks
4. **Test playback:** Verify animations feel natural and intentional
5. **Accessibility check:** Ensure `prefers-reduced-motion` is respected
6. **Performance test:** Verify animations run smoothly on lower-end devices
7. **Consistency check:** Ensure similar interactions use consistent timing

### Motion Best Practices

- **Purpose-driven:** Every animation should have a clear purpose (feedback, guidance, delight)
- **Consistency:** Use the same duration and easing for similar interactions
- **Performance:** Prefer transform and opacity animations (GPU-accelerated)
- **Accessibility:** Always respect `prefers-reduced-motion` media query
- **Not distracting:** Keep animations fast enough to not feel sluggish (< 300ms)
- **Feedback:** Use animations to confirm user actions and state changes
- **Hierarchy:** Use duration to signal importance (faster = less important)

### Recommended Duration by Interaction Type

| Type | Duration | Easing |
|---|---|---|
| Micro-interaction (icon change) | 0.1s | ease |
| Hover feedback (button lift) | 0.15s | ease |
| Modal entrance | 0.2s | ease-out |
| Page transition | 0.3s | ease-in-out |
| Loading/indeterminate | 0.3s-0.6s | linear |

### Performance Tips

- Use `transform` and `opacity` for animations (don't animate position, width, height)
- Animate GPU-accelerated properties: `transform`, `opacity`
- Avoid animating: `left`, `right`, `top`, `bottom`, `width`, `height`, `padding`, `margin`
- Use `will-change` sparingly on animated elements
- Test on mobile devices; reduce complexity on lower-end devices
- Disable animations in `prefers-reduced-motion` context entirely
