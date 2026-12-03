# CLAUDE.md

This file provides context to Claude Code when working on this repository.

## Project Overview

Precision Frontend - Marketing site for an independent, founder-led digital engineering practice (Kyle Langford). Positioning: core offerings are Enterprise CMS Modernization and Agency Development Partnerships. Hero headline "Websites built like precision machines." (the background video is a black-on-black car-commercial montage, so the copy must name websites). Stack (source of truth: `platforms` in HomeView.vue): Drupal 11/12, PHP / Symfony, WordPress / Gutenberg / ACF, Adobe AEM, Shopify / Liquid. Audience: established organizations with lean in-house teams, and digital agencies. Industries with real experience: higher ed, healthcare/health tech, energy/utilities, publishing. Insurance/finance and industrial are targets only: name them as audience, never as clients or experience.

Homepage sections (src/views/HomeView.vue): Hero (fixed intro screen, the only h1) → Introduction → Capabilities (four areas; 01 Engineering & Architecture is primary; `emerging` items are labeled) → Selected Work → Approach (principles + ways to work together) → About (founder + testimonials) → Contact.

Content rules:
- All selected work predates the practice; every project must state where it was delivered (e.g. "Delivered at Brunello, Inc.") and the founder's role.
- Don't invent clients, metrics, testimonials, or pricing. Pricing is intentionally not published.
- Founder-led voice: practice-centered copy, first person only in About/Contact. Don't imply a team.
- /services/* routes are live but unlinked pending a rewrite.

## Tech Stack

- **Framework**: Vue 3.5 (Composition API with `<script setup>`)
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS 4.0 with custom theme tokens
- **Language**: TypeScript
- **Deployment**: Vercel

## Project Structure

```
src/
├── App.vue                 # Header, footer, RouterView
├── views/HomeView.vue      # Homepage (all sections)
├── views/services/*.vue    # Legacy service pages (unlinked)
├── components/             # Icon, ServicePage
├── router/index.ts
├── main.ts
└── style.css               # Tailwind config + custom CSS

api/contact.js              # Vercel function: contact form -> Resend email

public/
├── favicon.svg
├── images/work/            # Project screenshots
└── llms.txt                # LLM context file (keep in sync with homepage)
```

## Code Conventions

### Vue Components
- Use `<script setup>` syntax (Composition API)
- Single-file component architecture (appropriate for landing page)
- Reactive state with `ref` and `computed`

### Styling
- Utility-first with Tailwind classes
- Custom theme tokens defined in `style.css` under `@theme`
- Component classes (`.card`, `.btn-primary`, `.btn-ghost`) for reusable patterns
- Spacing utilities: `.content-spacing`, `.section-padding`, `.actions-spacing`

### Colors
- `--color-ink`: #000000 (pure black background)
- `--color-orange`: #EA3700 (primary accent)
- `--color-offwhite`: #FFFFFF (text)
- `--color-slate`: #A0A0A0 (secondary text, WCAG AA compliant)

### Accessibility
- WCAG AA compliant contrast ratios
- Skip link for keyboard navigation
- Semantic HTML with proper ARIA labels
- `prefers-reduced-motion` support for animations
- Screen reader text with `.sr-only`

### Animations
- IntersectionObserver-based scroll animations
- `data-animate="fade-up"` attribute for animated elements
- `data-delay` attribute for staggered animations

## Commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build to /dist
npm run preview  # Preview production build
```

## Key Patterns

### Scroll Animations
Elements with `data-animate="fade-up"` are observed and animated when entering viewport. Respects `prefers-reduced-motion`.

### Theme Tokens
All colors and fonts are defined as CSS custom properties in `:root` and `@theme` for consistency.
