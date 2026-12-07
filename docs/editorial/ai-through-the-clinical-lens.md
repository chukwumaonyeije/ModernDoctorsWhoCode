# AI Through the Clinical Lens

Launch: December 7, 2026. Publish the overview and first anchor essay only.

The collection belongs to Journal / Physician-Developer Reflections. Articles are independent, not course lessons. The user requested one anchor article weekly; this overrides the supplied editorial proposal's recommendation to avoid a schedule. Future essays remain planned topics, not published placeholders or scheduled automatic publications.

## Publication workflow

Use `collection: ai-through-the-clinical-lens` in article frontmatter. The collection page automatically lists non-draft members and keeps the overview separate. Keep membership IDs in `src/data/journal-collections.ts` aligned with the schema enum. Preserve `/blog/` article URLs and generate narration for every release.

## Planned anchors

- December 7: Teaching the Machine to Make Rounds (launch)
- December 14: The Sycophantic Intern
- December 21: Passing the Boards Does Not Make You a Good Doctor
- December 28: An M&M Conference for Artificial Intelligence
- January 4, 2027: The AI That Invented a Patient History
- January 11: When the Resident Knows More Than the Attending
- January 18: The Hippocratic Oath for Machines

These are editorial targets; the remaining articles will be completed later.

## Source handling

The supplied OVERVIEW.docx is an editorial recommendation addressed to the author. Its publishable ideas were adapted into a first-person collection introduction; implementation advice, draft metadata, and speculative book planning were omitted. FIRST ARTICLE.docx was converted to MDX with its prose and comparison table preserved, source hyperlinks added, redundant document labels/byline removed, and its em-dashes changed to commas. Both use the existing Doctors Who Code brand image and generated article-specific social cards.

## Release verification

- Locked dependency install and full `npm run check` passed before and after adding the collection.
- Desktop and mobile collection navigation checks passed, including overview/essay links, table rendering, and horizontal overflow.
- Existing Journal chronological sorting and failed-index retry tests passed on both viewports.
- The existing featured-picks browser test expects three articles, but the unchanged production source already marks four articles featured. It fails at that stale count on both viewports; neither new article is featured. No unrelated article metadata or tests were changed.
- The four supplied AI research references were verified against their arXiv records. Additional sources cover sycophancy, clinical evaluation, and ACOG/SMFM clinical context.

- Final audio-inclusive `npm run check` passed: 771 protected pages, 232 protected articles, 416 protected public assets, and no new reference failures.
- Fish Audio generated both recordings with the configured cloned voice before publication. They ship with frontmatter and preservation records in the same commit; no follow-up narration commit is required.
- Local `small.en` speech-to-source review: overview 99.7% normalized word-sequence similarity (3:32); first essay 97.5% (16:57). Reviewed differences are chiefly proper names, acronyms, word splitting, and reference-number formatting. No substantial omitted passages were found. This is automated transcript review, not a claim of human listening or perfect pronunciation. The standard narration script omits the comparison table's Markdown rows.
- FFmpeg decoded the complete first-essay recording without errors. Both generated social cards are available; the long first-essay title renders without clipping.
