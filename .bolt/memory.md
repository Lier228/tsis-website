# Project memory

## Product intent & audience

- Static portfolio for Madiyar Semey, junior Java backend developer, targeting recruiters and technical reviewers for internship applications (TSIS #01 Iteration 1).
- Single-page React + TypeScript + Vite site; deploy target is static upload to InfinityFree. No backend, auth, analytics, or contact-form dependencies — contact via email/GitHub links.
- Sections: Hero (name, role, intro, CTAs) → Projects (3) → Experience & Education → Creative Work (3D gallery + sketches) → Contact & Privacy.
- Three projects with fixed repo links: Learning Platform Backend (BITLAB internship, Spring Boot/PostgreSQL), Ranobe Reader (individual BITLAB project), University System (team OOP academic project) — repos under github.com/Lier228.

## Brand personality & voice

- Editorial, honest, scannable; no invented metrics, claims, or credits.
- Learning entries (OOP, Go course, 3D modeling) framed as learning areas, not KBTU subjects; internship goal stated explicitly.
- Privacy notice reflects actual behavior only. Translations are first-pass pending owner review.

## Visual design & UX direction

- Distinctive editorial style: strong typography, intentional spacing, large imagery in Creative Work as the visual focus.
- Gallery: deliberate entrance animation; card→enlarged-view smooth transition; crossfade between angles; touch swipe, arrow keys, visible Prev/Next/Close; Escape closes and focus returns to originating card; sketches shown at source aspect ratios.
- Vinyl card: styled sleeve, visible grooves, center label; CSS sleeve until approved cover art. Official Spotify embed for playlist 1DMis2bBTWTRnCyBdHa0nW, opt-in load, silent start, spins only while playback confirmed by provider; stops on pause/end/error; "Open in Spotify" fallback.
- Reduced-motion respected; semantic HTML, visible focus, contrast, descriptive alt text; usable at 360/768/1440px.
- Hero: vinyl card beside intro on desktop, below on mobile.

## Decisions, constraints & rationale

- All image paths centralized in `src/assets.ts` (asset manifest) so the owner can swap 20 SVG placeholders (3 3D covers × 4 angles + 8 sketches) for real artwork; captions/alt live in the three locale files. Replacement images must not be sourced externally.
- Exclude private data: phone numbers, student IDs, grades, private photos, résumé, certificate scans.
- Locale selector (KK/RU/EN) persists choice, updates document lang/title/description, preserves current section.
- Tooling: typecheck/lint/build all pass (2 benign lint warnings); `dist/` ready for InfinityFree. Browser visual testing not possible in this environment.
- README documents layout/commands/asset swap; AGENTS.md covers scope, conventions, acceptance checks.
- Keep `.bolt/prompt` global instructions (JSX/Tailwind/Lucide, `@/` alias) authoritative without duplication.

## Open questions & assumptions

- Gallery assets pending upload (all 20 images are placeholders).
- Source/publication rights for reused 3D models/textures need checking before launch.
- Vinyl sleeve cover art pending approval.
- KK/RU/EN translations pending owner review.
- Layout and viewer behavior need visual verification in a preview/browser.