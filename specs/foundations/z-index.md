# Z-Index

## Overview
The z-index layering system establishes a consistent stacking hierarchy for all components across the Aero Design System. This ensures predictable layering behavior and prevents z-index conflicts throughout the application.

## Tokens

| Token | Value | Description |
|---|---|---|
| `--z-base` | 0 | Default stacking context for standard document flow |
| `--z-dropdown` | 100 | Dropdown menus, select lists, and cascading popups |
| `--z-sticky` | 200 | Sticky headers, toolbars, and fixed positioning elements |
| `--z-overlay` | 300 | Overlays, backdrops, and semi-transparent layers |
| `--z-modal` | 400 | Modal dialogs and modal backdrops |
| `--z-popover` | 500 | Popovers, tooltips, and context menus |
| `--z-toast` | 600 | Toast notifications and temporary alerts |

## Usage Guidelines

Always use z-index tokens instead of raw numeric values. This approach maintains consistency and prevents layering conflicts across the entire design system. When layering components:

1. Assign the appropriate token based on component type
2. Never use values outside the defined token hierarchy
3. For components that need custom layering, consult the design system team before introducing new values
4. Ensure backdrop elements sit one level below their overlay (e.g., modal backdrop at 399 or lower than modal content at 400)
5. Document any exceptions or special cases in component specifications

## Do's and Don'ts

### Do's
- Use token names in all CSS (e.g., `z-index: var(--z-modal)`)
- Apply sticky elements consistently with the --z-sticky token
- Stack modals at --z-modal and their backdrops below
- Keep all z-index values within the defined hierarchy

### Don'ts
- Never hardcode numeric z-index values
- Don't use arbitrary numbers like 9999 or 10000
- Don't create new z-index levels without team approval
- Don't mix token-based and numeric z-index values in the same codebase
- Don't assume z-index will work without proper stacking context

## Related
- [Elevation](elevation.md) – for shadow and depth systems
- [Motion](motion.md) – for layered animations and transitions
