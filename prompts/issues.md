# Issue #1 — feat: implement hero section

## Folder Structure

```
src/
  components/
    HeroSection/
      HeroSection.tsx
      HeroSection.module.css
      HeroSection.test.tsx
      index.ts
  pages/
    index.tsx
```

## File Names

| File | Purpose |
|---|---|
| `HeroSection.tsx` | Component logic and markup |
| `HeroSection.module.css` | Scoped styles for the hero |
| `HeroSection.test.tsx` | Unit and snapshot tests |
| `index.ts` | Re-export for clean imports |

## Component Breakdown

- **`HeroSection`** — root container; owns background color and full-width layout
  - **`HeroHeading`** — `<h1>` with large centered text (can be an internal element, not a separate file unless reused)
  - **`HeroSubheading`** — `<p>` or `<h2>` rendered below the heading
  - **`HeroButton`** — primary CTA `<button>` or `<a>`; accepts `label` and `href`/`onClick` props

Props interface for `HeroSection`:
```
heading: string
subheading: string
ctaLabel: string
ctaHref?: string
onCtaClick?: () => void
```

## Styling Strategy

- **CSS Modules** — scoped styles per component, no global leakage
- Background: `#111` on the root container
- Typography: use relative units (`rem`) for heading/subheading sizes
- CTA button: distinct foreground color for contrast on dark background
- Spacing: generous vertical padding via `padding-block` (e.g. `6rem` desktop, `4rem` mobile)

## Responsive Strategy

- Base styles target mobile (mobile-first)
- Single breakpoint at `768px` for desktop adjustments
- Heading font size scales up at the breakpoint (`clamp()` or media query)
- Layout is column-flex by default; no direction change needed (already stacked)
- Button and text stay centered on all viewports using `text-align: center` on the container

```css
/* mobile-first example */
.hero {
  padding-block: 4rem;
  text-align: center;
  background: #111;
}

@media (min-width: 768px) {
  .hero {
    padding-block: 6rem;
  }
}
```

## Testing Strategy

- **Snapshot test** — render `HeroSection` with sample props and assert the output does not change unexpectedly
- **Content tests** — assert heading, subheading, and CTA label text appear in the DOM
- **Interaction test** — assert `onCtaClick` is called when the button is clicked
- **Accessibility check** — assert heading has correct role/level (`h1`), button is keyboard-focusable
- Tool: **Jest + React Testing Library**

```
HeroSection
  ✓ renders the heading
  ✓ renders the subheading
  ✓ renders the CTA button with correct label
  ✓ calls onCtaClick when button is clicked
  ✓ matches snapshot
```
