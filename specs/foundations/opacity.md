# Opacity

## Overview
The opacity system provides standardized opacity tokens for consistent transparency and visual hierarchy across the Aero Design System. Opacity is used to create secondary content states, disabled states, and visual emphasis.

## Opacity Tokens

| Token | Value | Description |
|---|---|---|
| `--opacity-disabled` | 0.45 | Disabled form inputs, inactive buttons, unavailable actions |
| `--opacity-muted` | 0.85 | Secondary content, de-emphasized text, subtle UI elements |

## Usage Guidelines

### Disabled Elements
Apply `--opacity-disabled` to disabled or unavailable interactive elements:

```css
.button:disabled {
  opacity: var(--opacity-disabled);
  cursor: not-allowed;
}

.input:disabled {
  opacity: var(--opacity-disabled);
  background-color: var(--color-background-disabled);
}
```

### Muted/Secondary Content
Use `--opacity-muted` for secondary text, hints, or de-emphasized information:

```css
.text-secondary {
  opacity: var(--opacity-muted);
}

.input::placeholder {
  opacity: var(--opacity-muted);
}

.hint-text {
  opacity: var(--opacity-muted);
  font-size: var(--text-size-small);
}
```

### Hover and Focus States
Combine opacity with color changes for interactive feedback:

```css
.button:hover {
  background-color: var(--color-primary);
  opacity: 1;
}

.button:focus {
  outline: var(--border-default) solid var(--color-border-focus);
  outline-offset: 2px;
}
```

## Transparent Color Primitives

For advanced transparency needs, use color-specific transparency tokens:

```css
/* Dark transparent colors for overlays and backgrounds */
.overlay {
  background-color: var(--color-transparent-dark-light);
}

.modal-backdrop {
  background-color: var(--color-transparent-dark-heavy);
}

/* Light transparent colors for highlights and accents */
.highlight {
  background-color: var(--color-transparent-light-light);
}
```

Refer to `tokens.css` for the full range of `--color-transparent-dark-*` and `--color-transparent-light-*` primitives.

## Do's and Don'ts

### Do's
- Use opacity tokens instead of raw opacity values
- Apply `--opacity-disabled` to all disabled states
- Use `--opacity-muted` for secondary content
- Combine opacity with other visual indicators (color, text weight, size)
- Test opacity values at actual sizes and lighting conditions
- Document opacity usage in component specifications

### Don'ts
- Don't hardcode opacity values (e.g., `opacity: 0.5`)
- Don't use opacity alone to indicate state (combine with color/icon)
- Don't create custom opacity values without team approval
- Don't apply opacity to transparent color primitives (they're already transparent)
- Don't forget to add `cursor: not-allowed` to disabled elements
- Don't rely on opacity for critical information (ensure sufficient contrast)

## Accessibility Considerations

- **Readability:** Ensure text remains readable with opacity applied; verify contrast ratios
- **State indication:** Don't rely on opacity alone to show disabled state; use visual + semantic HTML
- **Motion:** Opacity can be used in animations; respect `prefers-reduced-motion` preferences
- **Color blindness:** Opacity changes alone may not indicate state differences; use color or icon changes too

## Related
- [Color](color.md) – for transparent color primitives and color tokens
- [Accessibility](accessibility.md) – for contrast requirements and state indication
- [Motion](motion.md) – for opacity in animations and transitions
