# Hillsdale Dental Care — Design Specification

## Brand essence

Hillsdale Dental Care is a 50-year family-owned practice that blends heritage warmth with modern San Jose confidence. The brand should feel like a trusted neighborhood institution that has quietly evolved with the times — less clinical, more craft-oriented — where a serif display face and a soft sage palette signal continuity, and where restrained motion and generous whitespace signal contemporary polish.

## Color palette

The palette centers on a muted sage green and warm cream, avoiding the generic dental-blue default. Neutrals lean warm rather than cool to preserve the heritage feel.

| Token | Hex | Role |
| --- | --- | --- |
| `--color-sage-900` | `#2F4A3A` | Deep sage — primary headings on cream, dark CTA background |
| `--color-sage-700` | `#4A6B54` | Primary — buttons, accents, active nav |
| `--color-sage-500` | `#7A9781` | Secondary — hover states, decorative |
| `--color-sage-200` | `#C9D7CC` | Tints — subtle dividers, card borders |
| `--color-sage-100` | `#E4ECDF` | Soft surface — trust strip background |
| `--color-cream` | `#F6F1E7` | Primary warm background — hero, testimonials |
| `--color-cream-light` | `#FBF8F1` | Page background — softer cream |
| `--color-terracotta` | `#C77D5A` | Accent — stars, highlights, emergency tag |
| `--color-gold` | `#B8864A` | Accent — 50-year heritage emphasis |
| `--color-ink` | `#2A2722` | Body text — warm near-black, not pure black |
| `--color-ink-soft` | `#5B5447` | Secondary text — warm muted |
| `--color-line` | `#E8E1D1` | Hairlines, dividers |
| `--color-white` | `#FFFFFF` | Cards, contrast surfaces |

**Gradients:**
- Hero: `linear-gradient(135deg, #E4ECDF 0%, #F6F1E7 100%)` — sage to cream
- CTA banner: `linear-gradient(135deg, #4A6B54 0%, #2F4A3A 100%)` — sage depth

## Typography

Both fonts are served via `next/font/google` for self-hosting and zero layout shift.

- **Headings:** `Playfair Display` (Google) — a transitional serif with high contrast. Signals heritage, craft, and editorial quality. Used for all H1–H3, hero display text, and section headers. Weights: 500, 600, 700.
- **Body:** `Lato` (Google) — humanist sans with warm geometry. Pairs with Playfair without fighting it. Weights: 400, 500, 700.

**Type scale (1.25 ratio, mobile-first):**

| Token | Mobile | Desktop | Use |
| --- | --- | --- | --- |
| `--text-display` | 2.5rem | 4rem | Hero H1 |
| `--text-h1` | 2rem | 3rem | Section headers |
| `--text-h2` | 1.5rem | 2.25rem | Subsection headers |
| `--text-h3` | 1.25rem | 1.5rem | Card titles |
| `--text-body-lg` | 1.125rem | 1.25rem | Hero subhead, lead paragraphs |
| `--text-body` | 1rem | 1rem | Default body |
| `--text-sm` | 0.875rem | 0.875rem | Meta, labels |
| `--text-xs` | 0.75rem | 0.75rem | Footer microcopy |

**Tracking rules:** Playfair headings use `letter-spacing: -0.01em` on display sizes, `0` otherwise. Lato body uses `letter-spacing: 0.01em` at small sizes for readability; all-caps labels use `0.12em`.

## Spacing system

4pt base unit. All spacing uses multiples of 4px via CSS custom properties.

| Token | Value | Common use |
| --- | --- | --- |
| `--space-1` | 4px | Hairline gaps |
| `--space-2` | 8px | Icon-text inline |
| `--space-3` | 12px | Tight stacking |
| `--space-4` | 16px | Default inline |
| `--space-6` | 24px | Card internal padding |
| `--space-8` | 32px | Card/section internal |
| `--space-12` | 48px | Between blocks |
| `--space-16` | 64px | Section vertical (mobile) |
| `--space-24` | 96px | Section vertical (desktop) |
| `--space-32` | 128px | Hero vertical (desktop) |

**Container widths:**
- `--container-sm` 640px, `--container-md` 768px, `--container-lg` 1024px, `--container-xl` 1200px (default page width).
- Horizontal page padding: 20px mobile, 32px tablet, 48px desktop.

## Shadows and elevation

- `--shadow-xs`: `0 1px 2px rgba(42, 39, 34, 0.04)` — cards at rest
- `--shadow-sm`: `0 4px 12px rgba(42, 39, 34, 0.06)` — cards on hover
- `--shadow-md`: `0 12px 32px rgba(42, 39, 34, 0.08)` — sticky nav on scroll
- `--shadow-lg`: `0 24px 48px rgba(47, 74, 58, 0.12)` — CTA banner depth

## Radii

- `--radius-sm` 6px (buttons, inputs), `--radius-md` 12px (cards), `--radius-lg` 20px (hero glass panels), `--radius-full` 9999px (pills, avatars).

## Component inventory

- **StickyNavbar** — Transparent over hero, cream with subtle shadow on scroll. Logo wordmark left in Playfair. 6 center links in Lato 500, 14px. Right side: phone icon + `tel:` number + primary "Book Appointment" button. Hamburger below 1024px collapses center + right into a slide-down panel.
- **HeroSection** — Full-width sage→cream gradient. Eyebrow label ("Family + Cosmetic Dentistry · San Jose") in all-caps Lato. Display Playfair H1. Lead paragraph in Lato. Primary + secondary CTAs. Inline trust chip row at bottom.
- **TrustSignalsStrip** — Three columns on desktop, stacked on mobile. Large metric in Playfair, supporting line in Lato. Sits on soft sage surface for contrast against page cream.
- **ServicesGrid / ServicesPreview** — 3-column card grid (1 col mobile, 2 tablet, 3 desktop). Each card: small custom SVG-style icon in sage, Playfair H3 title, 1–2 line description, subtle arrow link. Cream card on cream-light page, faint border, lifts on hover.
- **AboutPreview** — Two-column split. Left: Playfair H2 + narrative body. Right: decorative gradient panel with pull-quote or framed practice detail.
- **TestimonialCarousel / TestimonialsSection** — Cream section, 2×2 card grid on desktop, stack on mobile. Quote mark in terracotta. Star row, quote, attribution line with source (Google/Yelp) muted.
- **ProviderCard** — Avatar circle (gradient placeholder), Playfair name, credential line, short bio paragraph. 2-up layout on providers preview.
- **CTABanner** — Full-bleed sage gradient. Centered Playfair H2, two CTAs: solid cream button + ghost cream-bordered button.
- **Footer** — Four columns desktop, stacked mobile. Col 1: logo + tagline + address + phone. Col 2: office hours. Col 3: nav. Col 4: "Powered by Tebra" + legal microcopy. Thin top border in `--color-line`.
- **TrustBadges** — Inline pill row, cream surface with sage border. Each badge: small icon + metric (e.g. "★ 4.91 · 646 reviews"). Used inside hero and above footer.
- **Button primitives** — `Button` solid sage, `Button ghost` transparent with sage border, `Button cream` for CTAs on dark backgrounds. Always ≥44px tall for WCAG touch target.

## Homepage layout rules

Section order on homepage:

1. `StickyNavbar`
2. `HeroSection` (above the fold — trust chips visible)
3. `TrustSignalsStrip` (first scroll reveal — reinforces key metrics)
4. `ServicesPreview` (what we do)
5. `AboutPreview` (50-year story — why us)
6. `TestimonialsSection` (social proof — 4 quotes)
7. `ProvidersPreview` (meet the doctors)
8. `CTABanner` (final conversion push)
9. `Footer`

Vertical rhythm: every major section uses `--space-24` top/bottom padding on desktop, `--space-16` on mobile. Adjacent sections alternate cream-light ↔ cream ↔ sage-100 backgrounds to create subtle banding without hard color breaks.

Horizontal: content lives in a `--container-xl` (1200px) centered column with side gutters. Hero copy caps at 720px line length for readability; body copy caps at 64 characters per line.

## Motion and interaction

Restraint is the rule. No bouncing, parallax, or autoplay carousels.

- **Transitions:** default `200ms ease-out` for color/opacity, `240ms cubic-bezier(0.2, 0, 0.2, 1)` for transforms.
- **Hover:** buttons shift background 1 step darker + 2px `translateY(-1px)`; cards lift from `--shadow-xs` to `--shadow-sm` with a 1px border color shift.
- **Scroll:** navbar gains background + shadow after 24px scroll. No parallax. No animated counters.
- **Reveal:** sections fade+rise 8px on first viewport entry at `200ms`, once, respecting `prefers-reduced-motion`.
- **Focus:** all interactive elements show a 2px sage outline with 3px offset — never removed.

## Mobile-first approach

Built from 360px up. Breakpoints mirror Tailwind defaults:

- `sm` 640px — grid columns begin expanding
- `md` 768px — navbar begins transitioning from hamburger
- `lg` 1024px — full horizontal navbar, 3-col services, 2-col about
- `xl` 1280px — comfortable max container

Mobile-specific rules:

- Phone number is always reachable via a floating sticky "Call" affordance inside the navbar (tel: link on the phone icon is tappable even when center nav is collapsed).
- Hero CTAs stack and go full-width on `<sm`.
- All touch targets ≥44px.
- Hero display type caps at 2.5rem on mobile to prevent overflow.
- Images use `next/image` with responsive `sizes` when added; decorative gradient panels scale via `aspect-ratio` rather than fixed height.

## Accessibility

WCAG 2.1 AA baseline. Sage-700 on cream passes 4.5:1 for body, sage-900 on cream-light for heading safety. Every link carries an accessible name, every icon is either `aria-hidden` with adjacent text or carries an `aria-label`. Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) scope the page for screen readers.
