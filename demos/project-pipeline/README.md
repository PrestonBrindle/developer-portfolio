# Project Pipeline — Project Operations Dashboard

A local-first business dashboard for planning development assignments, estimating project contribution, and tracking workload. The included sample projects are fictional.

## Features

- Create, edit, and remove project records with project type, stage, budgeted hours, quoted fee, hourly labor cost and optional due date.
- Search by project name or type, filter by stage, and sort by deadline, fee or workload.
- Summarize project counts, active projects, budgeted hours, quoted fees and estimated contribution.
- Visualize workload distribution by stage.
- Save records in browser local storage and export CSV with spreadsheet-formula injection precautions.
- Responsive layout, labeled controls, status announcements and keyboard-accessible table scrolling.

## Run locally

Open `index.html` in a modern browser, or run `python -m http.server 8000` and visit http://localhost:8000. No dependencies or build step.

## Implementation

Data is modeled as validated project records. Hours are represented in quarter-hour units and currency in integer cents. Estimated contribution equals quoted fee minus budgeted labor cost; it excludes taxes and overhead and is not realized profit. Pure functions handle aggregation, validation, date sorting and filtering. DOM updates use textContent for user-provided strings. Persistence uses a dedicated local storage key.

## Automated tests

Run `node --test tests.mjs` with Node.js 20 or newer. Four test groups cover document structure, syntax, budgeting, rounding, filters, sorting, validation and CSV safety. All 34 assertions were verified against the committed source in a JavaScript harness. The Node CLI and end-to-end browser tests have not been run here.

## Manual verification checklist

1. Initial sample: 3 projects, 48 hours, $4,950 quoted fees, $2,630 estimated contribution.
2. Add a fictional project with 10 hours, $1,000 fee and $50 hourly cost. Expect 58 hours, $5,950 quoted fees and $3,130 contribution.
3. Edit its stage to Complete; confirm active count changes. Filter and sort; summary metrics should still reflect the full register.
4. Add a due date, sort by deadline, and verify undated records appear last.
5. Reload, check persistence, export CSV and inspect quoted values. Remove a record or restore sample data.
6. Test keyboard navigation, narrow screens, and behavior when storage is blocked.

## Scope and provenance

AI-assisted portfolio demonstration for technical review and learning, not a client engagement. No backend, accounts, multi-user synchronization, or external financial data. Browser and accessibility testing remain pending. GitHub Pages can be enabled in repository Settings → Pages using main / root.
