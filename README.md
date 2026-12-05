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
    Hero.tsx                    Name, role, intro, CTAs + playlist
    SpotifyPlayer.tsx           Opt-in Spotify playlist
    About.tsx                   About + useReveal hook (scroll entrance)
    Projects.tsx                Three Java projects with repo links
    Experience.tsx              Education, BITLAB, Selected Learning
    Gallery.tsx                 3D covers + sketch grid, opens the viewer
    LightboxViewer.tsx          Shared modal viewer (angles & sketches)
    Contact.tsx                 Email/GitHub/privacy + footer
  assets/
    gallery/                    3D renders (cabin and winter village web images)
    sketches/                   Sketch scans (eight original drawings)
```

## Local iteration after Bolt export

The initial build and first fixes were made in Bolt. The exported project was continued locally with Codex. The hero uses the music room render. The gallery manifest in `src/assets.ts` contains five original render views and eight drawings with captions in the three locale files. Run `npm ci` before the commands above.

## Deployment (InfinityFree)

`npm run build` produces a static `dist/` folder. Upload the *contents* of
`dist/` (including the `.htaccess`-free, plain files) to `htdocs/`. Because this
is a single page with section anchors, no server config is needed. Rebuild and
re-upload after any content change.

## Localization notes (pending owner review)

All three locale files are first-pass translations and **have not been reviewed
by the owner yet**. When editing, keep the three files structurally identical —
`en.ts` defines the shape the other two must match (enforced by the `Dict` type).

## Known gaps / to review before publication

- Source and publication rights for reused 3ds Max models, textures, posters,
  and screen artwork still need checking.
- Translations in all three locales are pending owner review.
