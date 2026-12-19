# SARF V2

Local-first, bilingual (Arabic RTL / English LTR) personal finance and life-management PWA built with HTML, CSS and vanilla JavaScript.

## Run locally
Because ES modules, IndexedDB and service workers need an HTTP origin, do not open `index.html` using `file://`.

```bash
python3 -m http.server 8080
```
Open `http://localhost:8080`.

## Deploy
Upload the contents of this folder to a GitHub repository. In **Settings → Pages**, choose the deployment branch and `/ (root)`. The app uses relative paths and is compatible with static hosting over HTTPS.

## Included
- IndexedDB persistence for finance and life records.
- SAR currency displayed to two decimal places; financial values are stored as integer halalas.
- Income and expenses with edit, delete, search and type filtering.
- Parent/child category management, with category selection on transaction forms.
- Monthly category analytics and income/expense/net cash-flow summaries.
- Optional automatic recurring expense recording (weekly, monthly or yearly), processed when the app is opened; duplicate records are prevented.
- Monthly spending overview and overall monthly budget.
- Projects, purchase queue, vault balances and internal transfers, savings goals, subscriptions and inventory.
- Tasks, habits, goals, focus timer, focus history, skills, subjects and weekly reflection.
- Weekly calendar combining scheduled events and due tasks.
- Study chapter records and an evenly distributed study-task schedule through the exam date.
- Local rule-based assistant that calculates answers from stored records.
- Arabic/English language switch, RTL/LTR, light/dark theme.
- JSON backup export and merge import with confirmation.
- Service worker offline app-shell cache and PWA manifest.
- Domain logic isolated in `js/domain.js` and covered by Node built-in unit tests (12 tests).

## Tests
Requires Node.js 18+:

```bash
node --test tests/core.test.mjs
```

## Data and privacy
Data is stored in this browser's IndexedDB. It is not automatically synced to another device and there is no account/backend. Export backups regularly. Import merges by record ID and can update records with matching IDs. Deleting all data is irreversible.

## Honest platform limitations
- A static PWA cannot block other iPhone apps or read private Screen Time statistics.
- iOS background notifications and service-worker execution are platform-controlled and not guaranteed. The app currently provides in-app reminders only; no push notification server is configured.
- The assistant is local rule-based. No external AI API is configured.
- Automatic recurring expense records are generated when the PWA is opened, not by a background scheduler; browser background execution is not guaranteed.
- Study-plan distribution creates dated tasks from the chapters the user manually adds; it does not generate educational content.
- Cross-device sync, authentication, payment processing and native iOS Screen Time integration are not included.
- Google Fonts are an optional external typography resource; the app remains usable if unavailable.

## Architecture
`js/db.js` owns IndexedDB access, `js/i18n.js` contains translations, and `js/app.js` owns navigation, rendering, domain actions and assistant logic. The storage module is versioned and uses named stores to make future migrations and cloud adapters possible.


### Latest visual and reliability update
The current package includes the Royal Indigo design system, responsive motion and reduced-motion handling, a first-load skeleton, scoped service-worker cache cleanup, recurring-payment query optimization, safer zero-budget display, module preference handling, transaction edit metadata, and chapter counts derived from saved chapter records. Validation currently includes JavaScript syntax checking and 12 passing Node tests; real-device Safari testing remains necessary.
