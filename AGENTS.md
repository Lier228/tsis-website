# AGENTS.md

Scope, conventions, and acceptance checks for this portfolio. Read this before
making changes.

## Scope

A static single-page portfolio (React + TypeScript + Vite) for Madiyar Semey,
targeting recruiters and technical reviewers evaluating a junior Java backend
candidate. Deliberately excludes: backend services, auth, analytics, cookies,
contact forms, and any data collection. Contact is by email and GitHub links
only. Deployment target is static file hosting (InfinityFree).

## Conventions

- **Content is data, not markup.** All user-facing text lives in
  `src/content/locales/{en,ru,kk}.ts`. Components render `t.*` fields and
  contain no hardcoded copy (email/GitHub constants in `Contact.tsx` are the
  only exception).
- **`en.ts` is the shape of record.** The `Dict` type in
  `src/content/types.ts` is derived from it; the other locales must stay
  structurally identical. A missing key is a type error — fix all three files
  together.
- **All image paths go through `src/assets.ts`.** No component imports an
  image directly. Add new gallery/sketch entries in the manifest with a key,
  then provide captions/alt text for that key in all three locales.
- **Locales switch document state.** `LocaleContext.tsx` owns
  `document.documentElement.lang`, `document.title`, and the meta description.
  The choice persists in `localStorage` under `portfolio-locale` — this is the
  only browser storage the site uses.
- **Viewer reuse.** One `LightboxViewer` serves both the 3D angle groups and
  the sketch grid. Don't build a second modal; extend the item shape instead.
- **Reduced motion is a feature, not an afterthought.** Any new animation must
  have a `prefers-reduced-motion` fallback in `src/index.css` (see the
  existing `.reveal` and `.crossfade-layer` rules).
- No emojis, no purple/indigo themes, icons come from `lucide-react`.

## Acceptance checks

Run all three before considering work done; all must pass:

```bash
npm run typecheck   # tsc --noEmit -p tsconfig.app.json
npm run lint
npm run build
```

Manual checks for content/UI changes:

- [ ] Switching KK/RU/EN updates nav, all sections, captions, tab title, and
      meta description; the choice survives a reload.
- [ ] Gallery cards and sketches open the viewer; Escape closes it; focus
      returns to the originating card; Previous/Next work by click, touch
      swipe, and arrow keys.
- [ ] The Spotify embed loads only after the visitor presses the button. The direct playlist link stays available.
- [ ] The page is usable at 360px, 768px, and 1440px widths.
- [ ] All three locale files still match the `Dict` shape exactly.
