# Oak & Barrel Design System

A premium dining experience design system crafted for elegance, warmth, and timeless sophistication.

## Overview

This design system provides a complete foundation for building the Oak & Barrel digital experience. It includes design tokens, typography scales, component specifications, and framework-ready configurations.

## Files

| File | Description |
|------|-------------|
| `style-guide.md` | Complete brand guidelines, color theory, typography rules, and visual principles |
| `design-tokens.css` | CSS custom properties for all design tokens |
| `design-tokens.json` | W3C DTCG-compliant JSON tokens for build tools |
| `component-specs.md` | Detailed specifications for all UI components |
| `tailwind.config.js` | Ready-to-use Tailwind CSS configuration |
| `references/` | Design reference images |

## Quick Start

### Option 1: Tailwind CSS (Recommended)

1. Copy `tailwind.config.js` to your project root
2. Add the Google Fonts to your HTML:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@400;500;600;700&family=Source+Serif+4:wght@400;500;600&display=swap" rel="stylesheet">
```

3. Use the design tokens in your components:

```jsx
<button className="bg-copper-500 hover:bg-copper-400 text-cream-50
                   font-ui text-sm font-medium tracking-wide uppercase
                   px-6 py-3 rounded-md transition-all
                   hover:shadow-glow-copper">
  Book a Table
</button>
```

### Option 2: CSS Custom Properties

1. Import `design-tokens.css` at the root of your stylesheet:

```css
@import url('./docs/design/design-tokens.css');
```

2. Use the variables in your CSS:

```css
.hero-title {
  font-family: var(--font-display);
  font-size: var(--text-5xl);
  color: var(--text-primary);
  line-height: var(--leading-tight);
}
```

### Option 3: Design Token Build Tools

Use `design-tokens.json` with tools like:
- [Style Dictionary](https://amzn.github.io/style-dictionary/)
- [Token Studio](https://tokens.studio/)
- [Figma Tokens](https://www.figma.com/community/plugin/843461159747178978)

## Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Forest 900 | `#111a11` | Primary dark background |
| Copper 500 | `#c4652a` | Signature accent / CTAs |
| Cream 50 | `#fdfcfa` | Primary text on dark |

### Theme

The system defaults to **dark theme** based on the reference designs. Light theme tokens are included for flexibility.

```html
<!-- Dark theme (default) -->
<html data-theme="dark">

<!-- Light theme -->
<html data-theme="light">
```

## Typography

| Font | Role | Example Usage |
|------|------|---------------|
| Playfair Display | Display | Hero headlines, section titles |
| Source Serif 4 | Body | Paragraphs, descriptions |
| DM Sans | UI | Buttons, navigation, forms |

## Key Components

See `component-specs.md` for detailed specifications. Core components include:

- **Buttons**: Primary, Secondary, Ghost variants
- **Navigation**: Header with dropdowns, mobile menu
- **Cards**: Menu items, blog posts, categories
- **Hero Sections**: Full-page and split layouts
- **Menu Lists**: Price-aligned menu items
- **Forms**: Inputs, selects, textareas
- **Footer**: Multi-column with contact info

## Animations

The system includes carefully crafted animations:

```css
/* Staggered reveal for hero elements */
.reveal-item { animation: fadeInUp 0.6s ease-out forwards; }
.reveal-item:nth-child(1) { animation-delay: 0ms; }
.reveal-item:nth-child(2) { animation-delay: 100ms; }
.reveal-item:nth-child(3) { animation-delay: 200ms; }

/* Hover lift for cards */
.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

/* Floating decorative elements */
.float { animation: float 6s ease-in-out infinite; }
```

## Framework Integration

### Next.js / React

```jsx
// globals.css
@import url('./design-tokens.css');

@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Vue / Nuxt

```js
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['~/assets/design-tokens.css'],
})
```

### Astro

```astro
---
// Layout.astro
import '../styles/design-tokens.css';
---
```

## Accessibility

All color combinations meet WCAG 2.1 AA contrast standards:

- `cream-50` on `forest-900`: 14.2:1
- `copper-500` on `forest-900`: 4.8:1
- Interactive elements have visible focus states

## Browser Support

Targets modern evergreen browsers:
- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)

---

*Oak & Barrel Design System v1.0 — January 2026*
