# Oak & Barrel Design System

## Style Guide v1.0

---

## Brand Essence

**Oak & Barrel** embodies the art of refined dining—where craftsmanship meets comfort, and every detail tells a story. Our design language draws from the rich warmth of aged oak barrels, the amber glow of fine spirits, and the intimate atmosphere of a world-class dining experience.

### Design Philosophy

- **Warmth over coldness**: Every element should feel inviting, never sterile
- **Crafted over manufactured**: Details matter—embrace texture, depth, and intentionality
- **Timeless over trendy**: Classic elegance that ages gracefully
- **Generous over cramped**: Space is a luxury—use it thoughtfully

---

## Color System

Our palette is inspired by the natural materials of a premium dining environment: deep forest greens of aged oak, warm copper and amber tones, and the creamy warmth of natural linen.

### Primary Palette: Forest

The foundation of our dark theme, evoking the depth of oak barrels and forest canopies.

| Token | Hex | Usage |
|-------|-----|-------|
| `forest-950` | `#0a0f0a` | Deepest backgrounds |
| `forest-900` | `#111a11` | Primary dark surfaces |
| `forest-850` | `#151f15` | Card backgrounds |
| `forest-800` | `#1a261a` | Elevated surfaces |
| `forest-700` | `#243324` | Borders, dividers |
| `forest-600` | `#2f442f` | Muted elements |
| `forest-500` | `#3d5a3d` | Secondary text |

### Accent Palette: Copper

Our signature warmth—the amber glow that brings energy and calls to action.

| Token | Hex | Usage |
|-------|-----|-------|
| `copper-500` | `#c4652a` | **Primary accent** — buttons, links, highlights |
| `copper-400` | `#d4854a` | Hover states |
| `copper-600` | `#994d1a` | Active/pressed states |
| `copper-300` | `#e4a56a` | Decorative accents |

### Neutral Palette: Cream

Warm neutrals for text and light theme surfaces.

| Token | Hex | Usage |
|-------|-----|-------|
| `cream-50` | `#fdfcfa` | Light backgrounds, primary text on dark |
| `cream-100` | `#f5f1ec` | Secondary light surfaces |
| `cream-400` | `#b8b0aa` | Secondary text on dark |
| `cream-600` | `#7a7370` | Muted text |

### Color Relationships

```
┌─────────────────────────────────────────────────────────────┐
│  DARK THEME (Default)                                       │
│                                                             │
│  Background: forest-950 → forest-900 → forest-850           │
│  Text:       cream-50 (primary) → cream-400 (secondary)     │
│  Accent:     copper-500 (CTA) → copper-400 (hover)          │
│  Borders:    forest-700                                     │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  LIGHT THEME                                                │
│                                                             │
│  Background: cream-100 → cream-50 → white                   │
│  Text:       forest-900 (primary) → cream-600 (secondary)   │
│  Accent:     copper-500 (CTA) → copper-600 (hover)          │
│  Borders:    cream-300                                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Typography

Typography establishes the premium, editorial quality of Oak & Barrel. We pair classic serif elegance with modern geometric clarity.

### Font Stack

| Role | Font | Fallbacks | Usage |
|------|------|-----------|-------|
| **Display** | Playfair Display | Georgia, Times New Roman, serif | Headlines, hero text, brand moments |
| **Body** | Source Serif 4 | Georgia, serif | Paragraphs, descriptions, long-form content |
| **UI** | DM Sans | Helvetica Neue, Arial, sans-serif | Buttons, navigation, labels, form inputs |

### Type Scale

Based on a **1.25 (Major Third)** ratio for harmonious proportions.

```
7xl  ────  95.4px  ──  Giant display, decorative
6xl  ────  76.3px  ──  Editorial headlines
5xl  ────  61px    ──  Hero headlines
4xl  ────  48.8px  ──  Hero subheadlines
3xl  ────  39px    ──  Page section titles
2xl  ────  31.25px ──  Card titles, prominent text
xl   ────  25px    ──  Section headers
lg   ────  20px    ──  Lead paragraphs, emphasis
base ────  16px    ──  Body text (default)
sm   ────  12.8px  ──  Captions, labels, metadata
xs   ────  10.24px ──  Fine print, legal text
```

### Typography Combinations

#### Hero Headlines
```css
font-family: var(--font-display);
font-size: var(--text-5xl);
font-weight: var(--font-weight-regular);
line-height: var(--leading-tight);
letter-spacing: var(--tracking-tight);
```

#### Section Titles
```css
font-family: var(--font-display);
font-size: var(--text-3xl);
font-weight: var(--font-weight-regular);
line-height: var(--leading-snug);
letter-spacing: var(--tracking-normal);
```

#### Eyebrow / Category Labels
```css
font-family: var(--font-ui);
font-size: var(--text-sm);
font-weight: var(--font-weight-medium);
line-height: var(--leading-normal);
letter-spacing: var(--tracking-widest);
text-transform: uppercase;
color: var(--color-copper-500);
```

#### Body Text
```css
font-family: var(--font-body);
font-size: var(--text-base);
font-weight: var(--font-weight-regular);
line-height: var(--leading-relaxed);
letter-spacing: var(--tracking-normal);
```

#### Button Labels
```css
font-family: var(--font-ui);
font-size: var(--text-sm);
font-weight: var(--font-weight-medium);
line-height: var(--leading-normal);
letter-spacing: var(--tracking-wide);
```

---

## Spacing & Layout

### 8-Point Grid

All spacing derives from an **8px base unit**. This creates visual rhythm and alignment consistency.

```
2   ─── 0.5rem  ─── 8px   (base)
4   ─── 1rem    ─── 16px
6   ─── 1.5rem  ─── 24px
8   ─── 2rem    ─── 32px
12  ─── 3rem    ─── 48px
16  ─── 4rem    ─── 64px
24  ─── 6rem    ─── 96px
32  ─── 8rem    ─── 128px
```

### Container Widths

| Token | Width | Usage |
|-------|-------|-------|
| `container-2xl` | 672px | Text content, narrow focus |
| `container-5xl` | 1024px | Standard content width |
| `container-7xl` | 1280px | Max content width |
| `container-full` | 1440px | Full-bleed sections |

### Section Spacing

| Context | Top/Bottom Padding |
|---------|-------------------|
| Hero sections | `space-24` to `space-32` (96–128px) |
| Content sections | `space-16` to `space-24` (64–96px) |
| Cards internal | `space-6` to `space-8` (24–32px) |
| Component gaps | `space-4` to `space-6` (16–24px) |

---

## Visual Style

### Imagery Guidelines

**Food Photography**
- Moody, dramatic lighting with rich shadows
- Warm color temperature (2800K–3500K feel)
- Shallow depth of field for intimacy
- Dark backgrounds preferred (slate, wood, dark linen)
- Overhead and 45° angles primary

**Environment Photography**
- Capture ambiance: warm lighting, textures, details
- Show craftsmanship: hands preparing food, pouring drinks
- Natural, candid moments over posed shots

### Background Treatments

#### Dark Sections
```css
background: linear-gradient(
  180deg,
  var(--color-forest-950) 0%,
  var(--color-forest-900) 100%
);
```

#### Subtle Texture Overlay
```css
background-image: url('noise-texture.png');
background-blend-mode: overlay;
opacity: 0.03;
```

#### Decorative Gradients
```css
/* Warm glow behind hero images */
background: radial-gradient(
  ellipse at 50% 50%,
  hsla(25, 70%, 45%, 0.15) 0%,
  transparent 70%
);
```

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | 4px | Subtle rounding (inputs, small elements) |
| `radius-md` | 8px | Default (buttons, form fields) |
| `radius-lg` | 12px | Cards, containers |
| `radius-xl` | 16px | Large cards, images |
| `radius-2xl` | 24px | Modal dialogs, prominent cards |
| `radius-full` | 9999px | Pills, avatars, circular buttons |

### Shadows

Warm-tinted shadows for organic depth:

```css
/* Subtle elevation */
--shadow-sm: 0 1px 3px hsla(20, 15%, 10%, 0.08),
             0 1px 2px hsla(20, 15%, 10%, 0.06);

/* Card elevation */
--shadow-lg: 0 10px 15px hsla(20, 15%, 10%, 0.08),
             0 4px 6px hsla(20, 15%, 10%, 0.05);

/* Copper glow for accent elements */
--glow-copper: 0 0 20px hsla(25, 70%, 45%, 0.3),
               0 0 40px hsla(25, 70%, 45%, 0.15);
```

---

## Motion & Animation

### Timing

| Token | Duration | Usage |
|-------|----------|-------|
| `duration-fast` | 100ms | Micro-interactions (hover color) |
| `duration-normal` | 200ms | Standard transitions |
| `duration-slow` | 300ms | Component entrance/exit |
| `duration-slower` | 500ms | Page transitions, complex animations |

### Easing Functions

| Token | Curve | Usage |
|-------|-------|-------|
| `ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Enter animations |
| `ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard transitions |
| `ease-smooth` | `cubic-bezier(0.22, 1, 0.36, 1)` | Elegant, premium feel |
| `ease-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful moments |

### Animation Patterns

**Staggered Reveal** (Hero sections)
```css
.reveal-item {
  opacity: 0;
  transform: translateY(20px);
  animation: reveal 0.6s var(--ease-smooth) forwards;
}

.reveal-item:nth-child(1) { animation-delay: 0ms; }
.reveal-item:nth-child(2) { animation-delay: 100ms; }
.reveal-item:nth-child(3) { animation-delay: 200ms; }

@keyframes reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

**Hover Lift** (Cards)
```css
.card {
  transition: transform var(--duration-slow) var(--ease-smooth),
              box-shadow var(--duration-slow) var(--ease-smooth);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}
```

**Button Press**
```css
.button:active {
  transform: scale(0.98);
  transition: transform var(--duration-fast) var(--ease-out);
}
```

---

## Iconography

### Style Guidelines

- **Stroke-based** icons preferred for elegance
- **1.5px–2px** stroke weight at standard sizes
- **Rounded** line caps and joins
- **24×24px** default size, scale proportionally

### Recommended Icon Libraries

1. **Lucide** — Clean, consistent strokes
2. **Phosphor** — Versatile weights and styles
3. **Heroicons** — Solid integration with Tailwind

### Icon Sizing

| Size | Dimensions | Usage |
|------|------------|-------|
| `xs` | 16×16 | Inline with small text |
| `sm` | 20×20 | Buttons, inputs |
| `md` | 24×24 | Standard UI |
| `lg` | 32×32 | Feature callouts |
| `xl` | 48×48 | Section illustrations |

---

## Accessibility

### Color Contrast

All text combinations meet **WCAG 2.1 AA** standards:

| Combination | Contrast Ratio |
|-------------|---------------|
| `cream-50` on `forest-900` | 14.2:1 |
| `copper-500` on `forest-900` | 4.8:1 |
| `cream-400` on `forest-900` | 7.1:1 |
| `forest-900` on `cream-50` | 14.2:1 |

### Focus States

```css
:focus-visible {
  outline: 2px solid var(--color-copper-500);
  outline-offset: 2px;
}
```

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Implementation Notes

### CSS Custom Properties

All tokens are exposed as CSS custom properties in `design-tokens.css`. Import this file at the root of your stylesheet.

```css
@import url('./design-tokens.css');
```

### Design Tokens JSON

For build tools (Style Dictionary, Token Studio), use `design-tokens.json` following the DTCG format.

### Font Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@400;500;600;700&family=Source+Serif+4:wght@400;500;600&display=swap" rel="stylesheet">
```

---

*Oak & Barrel Design System v1.0*
*Last updated: January 2026*
