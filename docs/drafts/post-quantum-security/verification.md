# Verification

Checked December 4, 2026.

- `npm run check` before editing found nine preservation errors, all referencing the existing missing `/images/posts/the-distribution-is-not-a-publication-it-is-a-build-hero.png` asset.
- `npm run check` after this work passed all 32 tests, learning graph validation, production build, author identity, article experience, protected routes, and the legacy internal-link check. Preservation still failed on exactly the same nine missing-asset references. No baseline or unrelated article was changed.
- Learning graph: 3 paths, 12 courses, 55 lessons. This work adds one draft course and six draft lessons linked to six draft posts.
- Draft PQC article routes were not emitted. The standalone HTML was copied into the output, as expected for files in `public/slides`.
- Headless Edge checked every slide at 1440 x 1050 and 390 x 844. No horizontal overflow or page-script errors occurred. Previous/next boundaries, answer disclosure, continuous reading mode, arrow navigation, and print visibility passed.
- With JavaScript disabled, all ten slides remained readable and inactive controls stayed hidden.
- Screenshots of all ten slides at both viewport sizes were visually reviewed. A ten-page landscape print export was generated; representative print output was visually reviewed. No clipping was observed. This is not a full accessibility certification.
- All six article drafts contain no em-dashes. Cases are explicitly fictional. No patient data, real credentials, analytics, external scripts, or remote slide assets were added.
- Existing installed dependencies were used without dependency changes. No narration generation, commit, push, or deployment ran.

Local diagnostic logs, screenshots, and scripts are in ignored `tmp/pqc/`. The Playwright-managed browser was unavailable and the sandbox blocked the installed browser from launching; the same local presentation checks succeeded using headless Edge with approved filesystem/process access.
