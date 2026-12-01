# Teman Menulis PSLE project status

Checkpoint on 1 December 2026 (Singapore). The site is staged locally. Production publication is pending.

| Phase | Verified local state |
| --- | --- |
| 1. Research and audit | Read SEAB’s 2026 Malay Language (0006) specification and P6 school guidance. Inspected the live G3 HTML, its source repository at commit 53b8554, CSS breakpoints and palette, artwork and question structure, step flow, rubric selectors and localStorage. The G3 clone is clean. |
| 2. Foundation | Responsive static homepage, three original homepage illustrations, navigation, question bank and category search. |
| 3. Topic | 25 original questions and 75 distinct selectable plots are in the application. 25 topic exercises have a reviewed thumbnail and three story illustrations. |
| 4. Picture | 25 original scene briefs, eight optional cues and three endings per set. 25 picture exercises have been integrated after visual review, each with five illustrations, a sixth open frame and picture-to-paragraph links. |
| 5. Notes and criteria | Eight revision topics and three descriptive levels across Isi and Bahasa, identified as learning guidance. |
| 6. Progress | Browser-local saving, dashboard, copy and print views, composition word count and JSON export/import implemented. |
| 7. QA | JavaScript syntax and Node checks passed for data, asset references, routes, workspace markup, word count and import record shape. Browser and physical school-device checks are pending. The Chromium launcher was present without its executable, and the browser download endpoint returned 403. |
| 8. Deployment | The separate public repository was created and GitHub connector write access was verified. The site files and Pages deployment are pending release checks. |

## Remaining assets and deployment

1. Finish and inspect the remaining picture sheets for consistent characters, action and framing before adding them. Remaining picture IDs: none.
2. Finish and inspect the remaining distinct topical thumbnails and plot illustrations. Remaining topic IDs: none.
3. Use the source briefs in `pictures.tsv` and guidance in `picture-content.tsv`. Re-export the assets as WebP under `assets/<ID>/` and update `questions.js`. Screen each ordered visual sequence against its Malay alt text, including the open sixth frame and the writing-stage grouping. Validate all 50 question cards and their assets.
4. Run live interaction checks on desktop, tablet and mobile widths, then test on a school-issued device. Include browser reload, local storage, completion, import/export, zoom, print and keyboard use.
5. Open [zifahluz/teman-menulis-psle](https://github.com/zifahluz/teman-menulis-psle). Commit the finished site, including `.nojekyll`, to `main`. In GitHub **Settings > Pages**, choose **Deploy from a branch**, then **main** and **/(root)**. Confirm the deployment and repeat key tests at [the target site](https://zifahluz.github.io/teman-menulis-psle/).
