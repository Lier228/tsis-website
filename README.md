# Madiyar Semey — Portfolio

A static, trilingual (Kazakh, Russian, English) single-page portfolio for a junior
Java backend developer. Built with React, TypeScript, and Vite. No backend, no
analytics, no forms — contact happens through email and GitHub links.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local dev server |
| `npm run build` | Produces the production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run typecheck` | Runs the TypeScript compiler with no output files |
| `npm run lint` | Lints the source with ESLint |

## Directory layout

```text
index.html                      Page shell, fonts, default meta tags
src/
  App.tsx                       Page composition (one section per block)
  assets.ts                     ⚠ ALL gallery image paths — single manifest
  content/
    LocaleContext.tsx           Locale state, localStorage persistence, <html> updates
    types.ts                    Shared Dict / GalleryWork / SketchItem types
    locales/
      en.ts                     English text (source of truth for the Dict shape)
      ru.ts                     Russian
      kk.ts                     Kazakh
  components/
    SiteHeader.tsx              Fixed nav, mobile menu, KK/RU/EN selector
    Hero.tsx                    Name, role, intro, CTAs + vinyl card
    VinylPlayer.tsx             Opt-in Spotify embed + CSS vinyl
    About.tsx                   About + useReveal hook (scroll entrance)
    Projects.tsx                Three Java projects with repo links
    Experience.tsx              Education, BITLAB, Selected Learning
    Gallery.tsx                 3D covers + sketch grid, opens the viewer
    LightboxViewer.tsx          Shared modal viewer (angles & sketches)
    Contact.tsx                 Email/GitHub/privacy + footer
  assets/
    gallery/                    3D renders (4 angle placeholders per work)
    sketches/                   Sketch scans (8 placeholders)
```

## Replacing placeholder artwork

1. Add your files anywhere under `src/assets/` (keep or change filenames).
2. Open **`src/assets.ts`** — every image the site shows is imported and mapped
   there, in one place. Update the imports (and delete the SVG placeholders).
3. Captions, alt text, and titles per image live in
   `src/content/locales/{en,ru,kk}.ts` under `gallery.works.*.angles` and
   `sketches.items`. Update those to match the real artwork.
4. Run `npm run build` to confirm nothing is broken.

The vinyl sleeve is CSS (`VinylPlayer.tsx`). Swap it for an `<img>` of the
approved cover inside the sleeve container when artwork is supplied.

## Deployment (InfinityFree)

`npm run build` produces a static `dist/` folder. Upload the *contents* of
`dist/` (including the `.htaccess`-free, plain files) to `htdocs/`. Because this
is a single page with hash-free anchors, no server config is needed. Rebuild and
re-upload after any content change.

## Localization notes (pending owner review)

All three locale files are first-pass translations and **have not been reviewed
by the owner yet**. When editing, keep the three files structurally identical —
`en.ts` defines the shape the other two must match (enforced by the `Dict` type).

## Known gaps / to review before publication

- Gallery and sketch images are generated SVG placeholders; real renders and
  scans have not been uploaded yet. Specifically still missing (named in the
  owner's asset plan):
  - Woodland Cabin — render 1 (cover + angle group)
  - Winter Village at Night — render 3 (cover + angle group)
  - Music Room Interior — render 1 (cover + angle group)
  - All eight sketch scans (to be placed in 01–08 order, with accurate
    localized captions once the files arrive; captions are placeholder text
    until then).
- Source and publication rights for reused 3ds Max models, textures, posters,
  and screen artwork still need checking.
- Vinyl sleeve artwork not yet supplied; CSS stand-in is in place.
- Translations in all three locales are pending owner review.
