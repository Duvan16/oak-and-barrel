# Oak & Barrel Component Specifications

## Component Library v1.0

This document defines the specifications for all UI components in the Oak & Barrel design system. Each component includes structure, variants, states, and implementation guidelines.

---

## Table of Contents

1. [Buttons](#buttons)
2. [Navigation](#navigation)
3. [Cards](#cards)
4. [Menu Items](#menu-items)
5. [Hero Sections](#hero-sections)
6. [Form Elements](#form-elements)
7. [Testimonials](#testimonials)
8. [Footer](#footer)
9. [Badges & Labels](#badges--labels)
10. [Media Components](#media-components)

---

## Buttons

### Primary Button

The signature call-to-action with copper accent.

```
┌─────────────────────────────────────┐
│         BOOK A TABLE                │
└─────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Background | `copper-500` |
| Text | `cream-50` |
| Font | `font-ui`, `text-sm`, `font-weight-medium` |
| Letter Spacing | `tracking-wide` |
| Padding | `space-3` vertical, `space-6` horizontal |
| Border Radius | `radius-md` (8px) |
| Text Transform | `uppercase` |

**States:**

| State | Changes |
|-------|---------|
| Hover | Background → `copper-400`, slight glow |
| Active | Background → `copper-600`, scale 0.98 |
| Focus | 2px copper outline, 2px offset |
| Disabled | opacity 0.5, cursor not-allowed |

**CSS Implementation:**

```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);

  padding: var(--space-3) var(--space-6);

  background-color: var(--color-copper-500);
  color: var(--color-cream-50);

  font-family: var(--font-ui);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;

  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;

  transition: var(--transition-all);
}

.btn-primary:hover {
  background-color: var(--color-copper-400);
  box-shadow: var(--glow-copper);
}

.btn-primary:active {
  background-color: var(--color-copper-600);
  transform: scale(0.98);
}
```

### Secondary Button (Outlined)

Subtle alternative for secondary actions.

```
┌─────────────────────────────────────┐
│         VIEW MENU                   │
│    (bordered, transparent fill)     │
└─────────────────────────────────────┘
```

**Specifications:**

| Property | Value |
|----------|-------|
| Background | `transparent` |
| Border | 1px `copper-500` |
| Text | `copper-500` |
| Other | Same as Primary |

**States:**

| State | Changes |
|-------|---------|
| Hover | Background → `copper-500` at 10% opacity |
| Active | Background → `copper-500` at 20% opacity |

### Ghost Button

Minimal button for tertiary actions.

**Specifications:**

| Property | Value |
|----------|-------|
| Background | `transparent` |
| Border | none |
| Text | `cream-50` (dark) or `forest-900` (light) |
| Underline | Optional, on hover |

### Button Sizes

| Size | Padding | Font Size | Icon Size |
|------|---------|-----------|-----------|
| `sm` | `space-2` × `space-4` | `text-xs` | 16px |
| `md` | `space-3` × `space-6` | `text-sm` | 20px |
| `lg` | `space-4` × `space-8` | `text-base` | 24px |

---

## Navigation

### Primary Navigation Bar

```
┌────────────────────────────────────────────────────────────────────────┐
│  🌿 Bonsai     Home   About   Pages ▾   Contact           [≡ MENU]    │
└────────────────────────────────────────────────────────────────────────┘
```

**Container:**

| Property | Value |
|----------|-------|
| Height | `space-20` (80px) |
| Background | `transparent` → `forest-900` on scroll |
| Position | `fixed`, top |
| Z-Index | `z-sticky` |
| Padding | `0` × `space-6` |
| Max Width | `container-full` |
| Transition | Background 300ms |

**Logo:**

| Property | Value |
|----------|-------|
| Font | `font-display`, `text-xl` |
| Color | `cream-50` |
| Icon | Decorative leaf/plant element in `copper-500` |

**Nav Links:**

| Property | Value |
|----------|-------|
| Font | `font-ui`, `text-sm`, `font-weight-medium` |
| Color | `cream-50` |
| Spacing | `space-8` between items |
| Hover | Color → `copper-400` |

**Menu Button (Mobile/Accent):**

| Property | Value |
|----------|-------|
| Background | `copper-500` |
| Text | `cream-50` |
| Padding | `space-2` × `space-4` |
| Radius | `radius-md` |
| Icon | Hamburger (≡) |

### Dropdown Menu

```
┌─────────────────────┐
│  Menu Item 1        │
│  Menu Item 2        │
│  Menu Item 3        │
└─────────────────────┘
```

**Container:**

| Property | Value |
|----------|-------|
| Background | `forest-800` |
| Border | 1px `forest-700` |
| Radius | `radius-lg` |
| Shadow | `shadow-xl` |
| Min Width | 200px |
| Padding | `space-2` |

**Menu Items:**

| Property | Value |
|----------|-------|
| Padding | `space-3` × `space-4` |
| Radius | `radius-sm` |
| Hover Background | `forest-700` |

---

## Cards

### Menu Card (Featured Item)

```
┌──────────────────────────────────────────────┐
│  ┌────────────────────────────────────────┐  │
│  │                                        │  │
│  │           [FOOD IMAGE]                 │  │
│  │                                        │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  • APPETIZER                                 │
│                                              │
│  Crispy Skin Salmon                          │
│  Yuzu, ponzu, microgreens                    │
│                                              │
│                                   $46.00     │
└──────────────────────────────────────────────┘
```

**Container:**

| Property | Value |
|----------|-------|
| Background | `forest-850` |
| Border | 1px `forest-700` |
| Radius | `radius-xl` |
| Padding | `space-4` |
| Hover | Lift -4px, `shadow-xl` |

**Image:**

| Property | Value |
|----------|-------|
| Radius | `radius-lg` |
| Aspect Ratio | 4:3 or 16:9 |
| Object Fit | `cover` |

**Category (Eyebrow):**

| Property | Value |
|----------|-------|
| Font | `font-ui`, `text-xs` |
| Color | `copper-500` |
| Letter Spacing | `tracking-widest` |
| Text Transform | `uppercase` |
| Marker | Bullet point or decorative line |

**Title:**

| Property | Value |
|----------|-------|
| Font | `font-display`, `text-xl` |
| Color | `cream-50` |
| Weight | `font-weight-regular` |
| Margin Top | `space-2` |

**Description:**

| Property | Value |
|----------|-------|
| Font | `font-body`, `text-sm` |
| Color | `cream-400` |
| Line Height | `leading-normal` |
| Margin Top | `space-1` |

**Price:**

| Property | Value |
|----------|-------|
| Font | `font-ui`, `text-lg` |
| Color | `cream-50` |
| Weight | `font-weight-medium` |
| Position | Bottom right or inline |

### Blog Card

```
┌──────────────────────────────────────────────┐
│  ┌────────────────────────────────────────┐  │
│  │          [BLOG IMAGE]                  │  │
│  │                                 📅     │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  JAN 24, 2024                                │
│                                              │
│  10 affordable hacks for home and           │
│  office spaces                              │
└──────────────────────────────────────────────┘
```

**Date Badge:**

| Property | Value |
|----------|-------|
| Position | Absolute, top-right of image |
| Background | `copper-500` |
| Color | `cream-50` |
| Font | `font-ui`, `text-xs` |
| Padding | `space-2` × `space-3` |
| Radius | `radius-sm` |

### Category Card (Service Section)

```
┌──────────────────────────────────────────────┐
│                                              │
│           [CIRCULAR IMAGE]                   │
│                                              │
│  • CATEGORY NAME •                           │
│                                              │
│  Soup & Ramen                                │
│                                              │
│  VIEW MORE →                                 │
│                                              │
└──────────────────────────────────────────────┘
```

**Image Container:**

| Property | Value |
|----------|-------|
| Shape | Circle (border-radius: full) |
| Size | 200px × 200px |
| Border | 2px `forest-700` |
| Margin | `0 auto` |

---

## Menu Items

### Menu List Item

```
┌────────────────────────────────────────────────────────────────────────┐
│                                                                        │
│  Philadelphia roll                                             $15.75  │
│  Salmon, tuna, cream cheese, avocado                                   │
│                                                                        │
│  ─────────────────────────────────────────────────────────────────     │
│                                                                        │
│  California roll                                               $12.25  │
│  Crab, avocado, cucumber, sesame                                       │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

**Layout:**

| Property | Value |
|----------|-------|
| Display | Flex, space-between |
| Padding | `space-4` vertical |
| Border Bottom | 1px `forest-700` (except last) |

**Item Name:**

| Property | Value |
|----------|-------|
| Font | `font-display`, `text-lg` |
| Color | `cream-50` |
| Weight | `font-weight-regular` |

**Description:**

| Property | Value |
|----------|-------|
| Font | `font-body`, `text-sm` |
| Color | `cream-400` |
| Margin Top | `space-1` |

**Price:**

| Property | Value |
|----------|-------|
| Font | `font-ui`, `text-base` |
| Color | `cream-50` |
| Weight | `font-weight-medium` |
| Text Align | Right |

---

## Hero Sections

### Primary Hero

```
┌────────────────────────────────────────────────────────────────────────┐
│                                                                        │
│                      [DECORATIVE PLANT/LEAF]                           │
│                                                                        │
│                    Delicious food &                                    │
│                wonderful eating experience                             │
│                                                                        │
│               We serve food, harmony, & laughter since 1998            │
│                                                                        │
│                        [ BOOK A TABLE ]                                │
│                                                                        │
│                                                                        │
│                    [LARGE HERO IMAGE]                                  │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

**Container:**

| Property | Value |
|----------|-------|
| Background | `forest-950` |
| Min Height | 100vh or 90vh |
| Padding | `space-24` top, `space-16` bottom |
| Text Align | Center |

**Headline:**

| Property | Value |
|----------|-------|
| Font | `font-display`, `text-5xl` to `text-6xl` |
| Color | `cream-50` |
| Weight | `font-weight-regular` |
| Line Height | `leading-tight` |
| Max Width | `container-3xl` |
| Margin | `0 auto` |

**Subheadline:**

| Property | Value |
|----------|-------|
| Font | `font-body`, `text-lg` |
| Color | `cream-400` |
| Margin Top | `space-4` |

**Hero Image:**

| Property | Value |
|----------|-------|
| Max Width | 80% of container |
| Margin | `space-12` auto 0 |
| Border Radius | `radius-2xl` |
| Shadow | `shadow-2xl` |

**Decorative Elements:**

- Tropical/botanical leaves positioned behind or beside content
- Subtle animated floating motion (translate Y, slow duration)
- Semi-transparent overlays with copper glow

### Split Hero (Image + Content)

```
┌────────────────────────────────────────────────────────────────────────┐
│                                                                        │
│  ┌─────────────────────┐      ┌─────────────────────────────────────┐  │
│  │                     │      │                                     │  │
│  │                     │      │  • SERVE QUALITY FOOD & DRINKS      │  │
│  │     [IMAGE]         │      │                                     │  │
│  │                     │      │  Immerse yourself in an             │  │
│  │                     │      │  asian experience.                  │  │
│  │                     │      │                                     │  │
│  │                     │      │  Savor sushi perfection—crafted...  │  │
│  │                     │      │                                     │  │
│  │                     │      │  [FIND MENU]  📞 +1234 456 780      │  │
│  │                     │      │                                     │  │
│  └─────────────────────┘      └─────────────────────────────────────┘  │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

**Grid:**

| Property | Value |
|----------|-------|
| Display | Grid |
| Columns | `1fr 1fr` (desktop), `1fr` (mobile) |
| Gap | `space-12` to `space-16` |
| Align Items | Center |

---

## Form Elements

### Text Input

```
┌────────────────────────────────────────────────────────────────────────┐
│  Your Name                                                             │
│  ──────────────────────────────────────────────────────────────────    │
│  John Doe                                                              │
└────────────────────────────────────────────────────────────────────────┘
```

**Label:**

| Property | Value |
|----------|-------|
| Font | `font-ui`, `text-sm` |
| Color | `cream-400` |
| Margin Bottom | `space-2` |

**Input:**

| Property | Value |
|----------|-------|
| Background | `transparent` or `forest-850` |
| Border | 1px `forest-700` (bottom only for minimal) |
| Border Radius | `radius-md` (full border) or `0` (bottom only) |
| Padding | `space-3` × `space-4` |
| Font | `font-body`, `text-base` |
| Color | `cream-50` |

**States:**

| State | Changes |
|-------|---------|
| Focus | Border → `copper-500` |
| Error | Border → `error`, helper text in red |
| Disabled | Opacity 0.5 |

### Select / Dropdown

Same styling as input with dropdown indicator (chevron icon).

### Textarea

Same styling as input, with min-height of `space-32`.

---

## Testimonials

### Quote Card

```
┌────────────────────────────────────────────────────────────────────────┐
│                                                                        │
│  "Authentic sushi and rolls, expertly crafted with care,               │
│   tradition, and exceptional flavors."                                 │
│                                                                        │
│                                           — Natalie T. Morgan          │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

**Container:**

| Property | Value |
|----------|-------|
| Background | `copper-500` or image with overlay |
| Padding | `space-12` |
| Border Radius | `radius-2xl` |

**Quote:**

| Property | Value |
|----------|-------|
| Font | `font-display`, `text-2xl` |
| Color | `cream-50` |
| Font Style | `italic` |
| Line Height | `leading-relaxed` |

**Attribution:**

| Property | Value |
|----------|-------|
| Font | `font-ui`, `text-sm` |
| Color | `cream-100` |
| Margin Top | `space-6` |
| Text Align | Right |

---

## Footer

### Footer Layout

```
┌────────────────────────────────────────────────────────────────────────┐
│                                                                        │
│  Timeless recipes to                    📍 123 North Avenue            │
│  savor & enjoy                             Adelaide, SA 5000           │
│                                                                        │
│                                         📧 hello@oakbarrel.com         │
│                                         📞 +61 412 345 678             │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  Copyright © Frameview    🌿 Oak & Barrel    PRIVACY POLICY  TERMS     │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

**Main Section:**

| Property | Value |
|----------|-------|
| Background | `forest-950` |
| Padding | `space-16` vertical |
| Display | Grid, 2+ columns |

**Tagline:**

| Property | Value |
|----------|-------|
| Font | `font-display`, `text-4xl` |
| Color | `cream-50` |
| Font Style | `italic` |

**Contact Info:**

| Property | Value |
|----------|-------|
| Font | `font-body`, `text-sm` |
| Color | `cream-400` |
| Line Height | `leading-loose` |

**Copyright Bar:**

| Property | Value |
|----------|-------|
| Background | `forest-900` |
| Padding | `space-4` vertical |
| Border Top | 1px `forest-700` |
| Font | `font-ui`, `text-xs` |
| Color | `cream-500` |

---

## Badges & Labels

### Category Badge

```
• APPETIZER
```

| Property | Value |
|----------|-------|
| Font | `font-ui`, `text-xs` |
| Color | `copper-500` |
| Letter Spacing | `tracking-widest` |
| Text Transform | `uppercase` |
| Decoration | Bullet point prefix |

### Date Badge

```
┌─────────────┐
│ JAN 24 2024 │
└─────────────┘
```

| Property | Value |
|----------|-------|
| Background | `copper-500` |
| Color | `cream-50` |
| Padding | `space-2` × `space-3` |
| Radius | `radius-sm` |
| Font | `font-ui`, `text-xs` |

### Partner Logo Strip

```
┌────────────────────────────────────────────────────────────────────────┐
│    [Logo]      [Logo]      [Logo]      [Logo]      [Logo]             │
└────────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| Display | Flex, `justify-between` or `justify-center` |
| Gap | `space-8` to `space-12` |
| Logo Color | Grayscale or `cream-400` |
| Logo Opacity | 0.6 → 1.0 on hover |

---

## Media Components

### Image with Overlay Text

```
┌────────────────────────────────────────────────────────────────────────┐
│                                                                        │
│  [BACKGROUND IMAGE]                                                    │
│                                                                        │
│     "Authentic sushi and rolls,                                        │
│      expertly crafted..."                                              │
│                        — Customer Name                                 │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

**Overlay:**

| Property | Value |
|----------|-------|
| Background | Linear gradient from bottom |
| Gradient | `transparent` → `forest-950/80%` |
| Position | Absolute, full cover |

### Video Embed

| Property | Value |
|----------|-------|
| Aspect Ratio | 16:9 |
| Border Radius | `radius-xl` |
| Overflow | Hidden |
| Shadow | `shadow-xl` |

### Image Gallery Grid

| Property | Value |
|----------|-------|
| Display | Grid |
| Columns | 3-4 columns |
| Gap | `space-4` |
| Item Radius | `radius-lg` |

---

## Responsive Breakpoints

| Breakpoint | Width | Key Changes |
|------------|-------|-------------|
| `sm` | 640px | Stack columns, reduce padding |
| `md` | 768px | 2-column grids |
| `lg` | 1024px | Full navigation visible |
| `xl` | 1280px | Max content width |
| `2xl` | 1536px | Extra breathing room |

### Mobile Adaptations

- Navigation → Hamburger menu with slide-out drawer
- Hero headlines → `text-4xl` instead of `text-6xl`
- Grid layouts → Single column
- Section padding → Reduce by 50%
- Touch targets → Minimum 44×44px

---

*Oak & Barrel Component Specifications v1.0*
*Last updated: January 2026*
