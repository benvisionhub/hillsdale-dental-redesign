# Hillsdale Dental Care — Redesign Brief

## Live site
https://www.hillsdaledentalcare.com/

## Current site analysis (from crawl + browser snapshot)

**Business profile:**
- Family + cosmetic dental practice, San Jose, CA
- Founded 1975 — 50+ years of service (major trust signal)
- Providers: Roge Jacob, DDS + Magdalena Azzarelli, DDS
- Address: 1660 Hillsdale Ave, Suite 130, San Jose, CA 95124
- Phone: 408-267-2550
- PPO insurance accepted (Aetna, Anthem, BCBS, Cigna, Delta Dental, Humana)
- Same-day emergency appointments
- 4.91/5 star rating (646 reviews) — excellent reputation

**Services:** Dental Implant Crown, Crowns & Bridges, Periodontal Treatments, Teeth Whitening, Laser Gum Therapy, Root Canal, Dental Exams

**Top-of-funnel pages visited:** Home (/), Services (/services), About (/about)

---

## Current site weaknesses (UX/design issues observed)

1. **Visual design is generic and dated** — looks like a template Tebra/Dental擎 site; no distinctive brand personality
2. **Hero section is text-only** — no photography, no visual mood, no emotional hook beyond the headline "Quality care you can smile about!"
3. **Testimonials buried** — star rating is at the bottom of the page; Google/Yelp reviews in a small carousel above the fold
4. **Color palette is bland** — primarily white/gray/blue, no warmth, no premium feel for cosmetic dentistry
5. **Typography hierarchy is flat** — H1 is just "Hillsdale Dental Care" with no drama or personality
6. **Services presented as a plain list** — no icons, no imagery, no visual differentiation between service categories
7. **Trust signals (50 years, 4.91 stars) are underemphasized** — should be above the fold
8. **Emergency care callout is buried** in a paragraph
9. **Navigation has dropdown complexity** but no clear primary CTA
10. **Mobile:** Not yet visually verified but nav structure suggests desktop-first legacy layout
11. **Footer:** Generic, Tebra.com attribution visible, no personality

---

## Redesign goals

**Style direction:** Warm, premium, trust-forward — think "boutique family practice with 50 years of history meets modern San Jose." Not clinical-cold, not sterile. Think warm whites, sage green accents, natural photography (smiles, Bay Area scenery), serif display font for headings to signal heritage + warmth.

**Philosophy:** "Heritage warmth, modern confidence." The 1975 founding is a superpower — lean into it without looking old-fashioned.

**Must-keep content:**
- All service names and descriptions
- All testimonials (verified Google + Yelp reviews)
- Phone number prominently accessible everywhere
- Address + office hours
- Emergency appointment messaging
- Insurance list
- Doctor names and credentials
- Blog article titles (can be redesigned, not removed)

**Priority pages to redesign:**
1. Homepage (hero, trust signals, services overview, testimonials, CTA)
2. Services page
3. About page (providers, practice history)

**Functional requirements:**
- Click-to-call on phone number everywhere
- Online booking link prominent (any scheduler they use)
- Fast load (optimized images)
- Accessible (WCAG 2.1 AA minimum)
- Responsive (mobile-first)

---

## Inspiration references (dental best-in-class)

Use these as design references (Claude Code will analyze):
- https://www.dentologie.com — warm editorial aesthetic, dental
- https://www.tend.com — modern, clean, consumer-friendly dental
- https://www.onemedical.com — warm primary-care aesthetic (scaled to dental)
- https://www.aestheticdentalcare.com — premium cosmetic dental
- https://www.prepired.com — clean, modern dental

---

## What to produce

1. **DESIGN.md** — full design specification (colors, typography, spacing, component inventory, layout decisions)
2. **Wireframe diagram** — SVG architecture/wireframe of the homepage layout (use architecture-diagram skill or Excalidraw)
3. **Hero concept** — description of hero section with image direction
4. **Next.js site** — complete redesigned homepage + services page in a Next.js app at ~/hillsdale-redesign/site/
5. **tokens.css** — CSS custom properties for all design tokens
6. **Deployment** — push to GitHub and deploy to Vercel preview

---

## Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS
- CSS custom properties for design tokens
- No external CMS dependencies

## Delivery target

- GitHub repo created
- Vercel preview URL
- All content from original site preserved
- No broken links or missing pages
