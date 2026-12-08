# Sophie Wargo — Portfolio

Portfolio for a UX Engineer, with two audience paths: **Recruiters / hiring
managers** (design systems, component libraries, Figma, AI) and **Clients**
(websites that look great and simply work).

Built with Next.js (App Router), React, TypeScript and CSS Modules. Deployed on Vercel.

## Scripts

```bash
npm run dev      # local dev server
npm run build    # production build
npm run lint     # ESLint (Next + full jsx-a11y recommended rules)
npm run format   # Prettier
```

## Structure

```
app/                      routes (file-based)
src/
  tokens/tokens.css       design tokens: primitives → semantic → tones
  styles/reset.css
  components/
    atoms/                Text, Arrow, TextLink, VisuallyHidden
    molecules/            AudienceLink
    organisms/            AudienceSplit
    templates/            SplashTemplate, ComingSoonTemplate
```

Components follow atomic design. Each lives in its own folder with a
`.tsx`, a `.module.css` and an `index.ts`. Components consume semantic
tokens only. Component-level tokens are declared at the top of their module.

## Tokens, tones and motion

- **Tones:** `data-tone="light" | "dark"` on any element remaps the semantic
  color tokens for everything inside it.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, all motion
  durations and distances collapse to zero in `tokens.css`. Components need no
  media queries of their own.
- **Breakpoint:** `48em` is where split layouts stack. It's documented in
  `tokens.css` because media queries can't read custom properties.
