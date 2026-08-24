# DESIGN_SYSTEM.md — Brew & Leaf

## 1. Design Direction

> Warm coffee & tea accessories store with a warm aesthetic.

## 2. Color Palette — Named Tokens

| Token | Hex | Usage |
|-------|-----|-------|
| `--paper` | #FAF6F1 | Page background (warm white) |
| `--ink` | #2C1810 | Body text / headlines |
| `--primary` | #6F4E37 | Primary button / brand |
| `--accent` | #C4A77D | Accent / promotion / badge |
| `--lavender` | #F5E6D3 | Soft background sections |
| `--peach` | #E8D5B7 | Warm background accents |
| `--chartreuse` | #D4A574 | Tertiary accent / highlights |
| `--surface` | #FFFFFF | Card background |
| `--surface-elevated` | #FAF6F1 | Elevated card background |
| `--border` | #E8D5B7 | Borders / dividers |
| `--glow` | rgba(111,78,55,0.12) | Subtle hover glow |
| `--glow-strong` | rgba(111,78,55,0.25) | Active hover glow |

## 3. Typography — Variable Fonts

| Purpose | Font | Source | Axes |
|---------|------|--------|------|
| Display / Headings | Cormorant Garamond | Google Fonts | wght |
| Body / UI | Manrope | Google Fonts | wght |

## 4. Effects

- **Glassmorphism**: `backdrop-filter: blur(16px)` on elevated cards
- **Scroll animations**: `IntersectionObserver` triggers `fadeInUp` / `scaleIn`
- **Hover glow**: `box-shadow: var(--glow)` on interactive elements
- **Variable fonts**: Optical size and weight axes for refined typography

## 5. Spacing & Radius

- Spacing density: airy
- `--radius-sm`: 10px
- `--radius-md`: 16px
- `--radius-lg`: 24px

## 6. Layout

- Homepage: editorial-scroll
- Navigation: top-bar
- Product cards: glass

## 7. Differentiation

This site auto-generated with unique design parameters:
- Category-specific palette: Coffee Bean
- Font pairing: Cormorant Garamond + Manrope
- Layout mode: editorial-scroll
- Card style: glass
- Mood: warm
