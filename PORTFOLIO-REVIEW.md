# Portfolio refresh — local review only

Branch: `career/portfolio-product-engineer`
Preview: http://localhost:4000

## Changes

- Approved T5 hero and Im'enSe experience copy, with Product Engineer footer/metadata.
- T4's six recommended projects first; the four existing cards remain below them.
- New covers are typographic summaries, not fabricated product screenshots.
- Cards without an established public demo are non-linked articles. No guessed repository URLs.
- Full descriptions remain visible, including prototype/release limitations and team attribution.
- Timesheet wording intentionally does not claim production deployment.

## Approval gates — do not deploy yet

- Confirm permission to publish the Qahwa and Content Factory contribution summaries. They are included for local review only, not cleared for publication. No client screenshots or internal links are included.
- Cursed Alarm uses the audited closed-test status, not an assertion of production Play Store availability. Reconfirm release status before publication.
- PolyClips stays labelled a prototype; no public demo was established. Clarify its relationship with the older TubeGiffer card before publishing both as separate products.
- Upvote Chat stays labelled a prototype, with simulated integration and unverified Twitch approval explicitly stated.
- The Download CV button still points to the existing 2024 PDF. Updating that asset was not part of this task.
- The pre-existing package-lock.json working-tree change was not modified or included in this branch's commit.

## Verification

- `npm test`: four rendered-content regression tests, verified failing before each corresponding implementation.
- `npm run lint`: passes with existing image/hook warnings.
- `npx tsc --noEmit`: passes.
- `npm run build`: passes (static home route); existing lint warnings and outdated Browserslist database notice remain.
- Local production server: `npm run start -- -p 4000 -H 127.0.0.1`.
- Headless Chrome at 1440×1000 and 390×844: HTTP 200, ten project cards, approved hero, Im'enSe heading, no horizontal overflow, no page errors.
- Visual checks: mobile hero and experience readable; desktop project descriptions and limitations visible.

No push or deployment performed. Human review and explicit deployment approval are required.
