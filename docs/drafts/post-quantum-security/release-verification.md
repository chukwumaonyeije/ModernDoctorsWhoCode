# Publication verification

Release prepared December 4, 2026, from production main 0d6dc0d in an isolated checkout. The user authorized generation and publication.

## Assets and narration

- Six original 16:9 PNG heroes generated with the built-in image tool, visually inspected, and saved under public/images/posts. Prompt set: hero-image-briefs.md.
- Six MP3 narrations generated with the configured Fish Audio author voice. The existing generator supplied the API configuration and text cleanup. Tables were converted into spoken labeled rows before cleanup, so comparisons and checklists are included. Exact spoken scripts are in narration/.
- All MP3 files decoded through ffmpeg without errors. No existing audio was regenerated.

| Lesson | Duration | Bytes |
| --- | --- | --- |
| 1 | 3:15 | 3,113,377 |
| 2 | 3:28 | 3,332,387 |
| 3 | 4:18 | 4,127,763 |
| 4 | 3:50 | 3,675,114 |
| 5 | 4:34 | 4,390,242 |
| 6 | 5:21 | 5,130,447 |

## Site checks

- Locked dependencies installed with npm ci in the isolated checkout.
- All 34 tests passed and the learning graph validated.
- Local browser checks passed: six lessons in sequence, correct nontechnical audience, six loaded hero images, course navigation, presentation controls, and no course horizontal overflow at 390px.
- The initial draft validation file describes the older workspace state. Production release verification uses current main and excludes unrelated drafts.

## Scope

The only shared code change is optional per-course audience metadata with the existing path audience as fallback. No old article body, narration, route, redirect, or original asset was edited. The original protected route manifest remains intact.

## Release gate

The complete npm run check passed with 34 tests, the production build, identity and article checks, protected routes, internal links, and preservation. The reviewed manifest update adds six articles, eleven pages, thirteen public assets, six feed items, eighteen endpoints, and ten sitemap URLs. Existing entries and their order are preserved. Validation after extension passed: 763 protected pages, 229 protected articles, 412 protected assets, fourteen redirects, and only the existing 49 reference-debt entries.

All six final audio players loaded valid durations in the local browser. The standalone ten-slide presentation controls worked. Production verification follows the push; see the final chat report for live URLs and deployment outcome.
