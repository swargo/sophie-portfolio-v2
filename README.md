# Sophie Wargo, Portfolio

A portfolio with two paths from a split landing page: **Recruiters** (UX
engineering and design systems work) and **Clients** (websites for small
businesses).

Next.js (App Router), React, TypeScript and CSS Modules. Deployed on Vercel.

## Scripts

```bash
npm run dev      # local dev server
npm run build    # production build
npm run lint     # ESLint (Next + full jsx-a11y recommended rules)
npm run format   # Prettier
```

## Environment

`RESEND_API_KEY` is required for the contact form (`/api/contact`). Add it to
`.env.local` locally and to the Vercel project settings.

## Structure

```
app/                  routes: /, /recruiters, /clients, /clients/contact, /api/contact
src/
  tokens/tokens.css   design tokens: primitives, semantic, tones, motion
  styles/reset.css
  content/            page copy and images, kept out of components
  components/         atomic design: atoms, molecules, organisms, templates
  hooks/              usePageTakeover, motion helpers
  utils/cx.ts         class name joiner
```

Each component lives in its own folder with a `.tsx`, a `.module.css` and an
`index.ts`, and uses semantic tokens only.

## Tones

`data-tone="light" | "dark"` remaps the semantic colors for a subtree. Each
section layout sets its tone, and `PageTone` extends it to `<html>` for the
overscroll area.

## Motion and accessibility

- Every motion token scales by one switch, `--motion-on`. The OS reduced-motion
  setting and the on-page **Pause motion** control both set it to 0, which
  stops all animation, including the particle canvas and the page takeover.
  A paused choice is saved and restored before first paint.
- Targets WCAG 2.2 AA. Checked with axe-core plus manual keyboard, contrast,
  reflow, text spacing and target size passes.
