# SARF V2 update

## Fixes and additions in this build

- Added nested parent/child category management and category selection for transactions.
- Added optional weekly/monthly/yearly recurring expense generation with duplicate protection and pause/resume controls.
- Added a weekly calendar combining events and due tasks.
- Added subject chapters and a study-plan distributor that creates dated tasks through the exam date.
- Added monthly category analytics and comparison with the previous month.
- Corrected local date handling to avoid UTC date shifts in local schedules.
- Split reusable planning and finance analytics logic into `js/domain.js`.
- Expanded automated tests from 6 to 12.
- Bumped the service-worker cache version so clients can receive the updated files.

## Data compatibility

The IndexedDB database name, version, and existing object stores were preserved. This update does not clear or replace existing local data. Export a JSON backup before replacing a deployed version as a general precaution.

## Known limitations

- Recurring expenses are processed when the app opens; a static PWA cannot guarantee background execution while closed.
- The weekly planner is a weekly agenda, not a full drag-and-drop calendar.
- Analytics include monthly totals, category breakdown, and previous-month spending comparison; they are not yet a full accounting/reporting suite.
- Study plans distribute user-entered chapter records into tasks; they do not generate lessons or educational material.
- Real iPhone app blocking, cloud sync, and external AI remain outside this PWA build.

## Royal Indigo refinement
- Applied the Royal Indigo palette with violet `#6d5efc`, gold accent `#e0a84a`, dark background `#0a0c15`, and light background `#f6f7fb`.
- Added page/card entrance transitions, button feedback, focus-visible states, reduced-motion support, and a first-load skeleton.
- Updated the PWA theme colors and app icon accent.
- Scoped service-worker cache cleanup to SARF-owned cache names and bumped the cache version.
- Optimized recurring payment processing to fetch transactions once and use a Set for duplicate checks.
- Prevented zero-budget percentage calculations, made module navigation respect disabled modules, and routed focus completion through the main renderer.
- Removed the duplicate generic subscription form configuration; retained the dedicated subscription form.
- Added transaction notes and `updatedAt` when editing transactions.
- Derived study chapter counts from the actual chapters store.
- Delayed backup object-URL revocation for better mobile download compatibility.

Validation: `node --check js/app.js` passed; all 12 Node tests passed. Browser and iPhone Safari visual testing has not been performed in this environment.
