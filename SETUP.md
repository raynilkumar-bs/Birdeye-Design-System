# Aero Design System — Setup Guide

## Quick Start (3 steps)

### 1. Open this folder in Cursor
Open `aero-design-system` folder in Cursor (File → Open Folder).

### 2. Install dependencies
Open the terminal in Cursor (`Ctrl + ~`) and run:

```bash
npm install
```

### 3. Launch Storybook
```bash
npm run storybook
```

This opens **http://localhost:6006** in your browser — your living design system!

---

## What's Inside

```
aero-design-system/
├── .storybook/           ← Storybook config
│   ├── main.ts
│   └── preview.ts
├── src/
│   ├── tokens/
│   │   ├── colors.css    ← CSS variables (from Figma)
│   │   └── index.ts      ← TypeScript color map
│   ├── components/
│   │   ├── ColorPalette/  ← Visual color documentation
│   │   │   ├── ColorPalette.tsx
│   │   │   ├── ColorPalette.css
│   │   │   └── ColorPalette.stories.tsx
│   │   └── Button/        ← Example component using tokens
│   │       ├── Button.tsx
│   │       ├── Button.css
│   │       └── Button.stories.tsx
│   └── index.ts           ← Public exports
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## How to Add a New Component

1. Create a folder: `src/components/YourComponent/`
2. Create these files:
   - `YourComponent.tsx` — the component
   - `YourComponent.css` — styles using `var(--color-*)` tokens
   - `YourComponent.stories.tsx` — Storybook stories
   - `index.ts` — exports
3. Storybook auto-discovers any `*.stories.tsx` file — just save and refresh.

## Using Tokens in Your Components

### In CSS
```css
.my-component {
  background-color: var(--color-blue-100);
  color: var(--color-gray-0);
  border: 1px solid var(--color-gray-50);
}
```

### In TypeScript
```tsx
import { colors } from '../../tokens';

const myColor = colors.blue[100]; // '#1976d2'
```

## Useful Commands

| Command               | What it does                          |
|-----------------------|---------------------------------------|
| `npm run storybook`   | Start Storybook dev server (port 6006)|
| `npm run build-storybook` | Build static Storybook site      |
| `npm run dev`         | Start Vite dev server                 |
| `npm run build`       | Production build                      |
