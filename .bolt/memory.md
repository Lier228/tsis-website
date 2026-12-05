# Project memory

## Product intent & audience

- Static portfolio for Madiyar Semey, junior Java backend developer, targeting recruiters and technical reviewers for internship applications.
- Single-page React + TypeScript + Vite site; static deploy to InfinityFree. No backend, auth, analytics, or contact form — contact via email/GitHub links.
- Sections: Hero (name, role, intro, CTAs) → Projects (3) → Experience & Education → Creative Work (3D gallery + sketches) → Contact & Privacy.
- Three fixed projects: Learning Platform Backend (BITLAB internship, Spring Boot/PostgreSQL), Ranobe Reader (individual BITLAB project), University System (team OOP academic) — repos under github.com/Lier228.
- Trilingual site (KK/RU/EN) — all locale content maintained across changes.

## Brand personality & voice

- Editorial, honest, scannable; no invented metrics, claims, or credits.
- Bio wording finalized: "a Java backend internship" (not "my first internship") in all three languages.
- Kazakh title/hero must not use the Russian "разработчик" — fixed; watch for similar language bleed.
- Privacy notice reflects actual behavior only. Translations remain first-pass pending owner review.

## Visual design & UX direction

- Distinctive editorial style: strong typography, intentional spacing, large imagery in Creative Work.
- Gallery viewer: opener captured once at open; Escape returns focus to that card; focus stays on Prev/Next while browsing. Sketches labeled "Sketch N of 8" (localized, `counterOf` key); 3D works use angle labels via `counterKind`.
- Motion: thumbnail "pop" opening into viewer, crossfade between angles, hero fade-up entrance — all skipped under reduced motion.
- Vinyl card: styled sleeve, visible grooves, center label; official Spotify embed for playlist 1DMis2bBTWTRnCyBdHa0nW, opt-in load, "Open in Spotify" fallback.
- Reduced-motion respected; semantic HTML, visible focus, contrast, descriptive alt text; usable at 360/768/1440px (3D grid 1→3 columns, sketches 2→4, header menu mobile-only, vinyl stacks below intro until 768px).

## Decisions, constraints & rationale

- Spotify vinyl spin driven by iframe API `playback_update`: spins only when `isPaused === false && isBuffering === false`; stops on pause/buffering/end/error. Load failure keeps a distinct loading state then restores the load button for retry.
- Mobile menu links: scroll to section → update URL hash → close menu (was: close on tap, blocking scroll).
- All image paths centralized in `src/assets.ts`; 20 SVG placeholders (3 covers × 4 angles + 8 sketches); captions/alt in locale files. Sketches numbered 01–08; replacements must not be externally sourced.
- Attached renders did not reach the project — Woodland Cabin (1), Winter Village (3), Music Room (1) renders + all 8 sketches recorded as missing in README open items; placeholders kept.
- Exclude private data: phone, student IDs, grades, private photos, résumé, certificate scans.
- Locale selector persists choice, updates document lang/title/description, preserves section.
- Tooling: typecheck/lint/build pass; `dist/` ready for InfinityFree. Browser visual testing not possible in this environment.
- Keep `.bolt/prompt` global instructions (JSX/Tailwind/Lucide, `@/` alias) authoritative without duplication.

## Open questions & assumptions

- Attached artwork still pending upload: three named renders + eight sketches (README list ready for owner).
- Source/publication rights for reused 3D models/textures need checking before launch.
- KK/RU/EN translations pending owner review.
- Needs real-browser testing: touch swipe feel, hash-scroll behavior on device, and Spotify retry path under actual playback blocking (coded, untested live).