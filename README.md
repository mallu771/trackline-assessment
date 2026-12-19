# Trackline — Issue Tracker

A responsive issue-tracking workspace built for the Junior Frontend Engineer take-home assessment.

## Setup and run

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

The Vite app runs at `http://localhost:5173` and JSON Server runs at `http://localhost:3001`. The `dev` command starts both processes together. The mock API is populated from `db.json` with 35 issues.

## What is included

- Issue list with title, status, priority, assignee and created date.
- Loading, empty and request-failure states, including retry.
- Debounced title search, combined status/priority filters and date/priority sorting.
- Shareable issue detail routes (`/issues/:id`) and an edit route (`/issues/:id/edit`).
- Shared create/edit form with inline validation and disabled save state while saving.
- Optimistic quick status changes with rollback and an error message if the API request fails.
- Responsive desktop/mobile layout and labelled, keyboard-accessible controls.
- Unit tests for search/filter/sort, form validation and a failed API request.

## Tests and coverage

```bash
npm test
npm run test:coverage
```

The text coverage summary is printed in the terminal. The HTML report is generated in `coverage/`.

## Assumptions and trade-offs

- JSON Server is used as the mock REST API; there is no authentication or real backend because the brief does not require either.
- The issue list is fetched once and search/filter/sort are performed in the browser. Search is debounced to avoid recalculating on every keystroke.
- Quick status updates are optimistic for immediate feedback. A failed request restores the previous status and displays an error.
- The optional extra selected for this implementation is not enabled; the required issue workflows and tests take priority.
- The visual system uses Tailwind CSS and small reusable shadcn-inspired primitives so the project stays easy to understand and customise.

## What I would do next

- Add pagination if the issue volume grows significantly.
- Add API integration tests and end-to-end tests for create/edit/detail flows.
- Add stronger server-side validation and authentication if this became a production application.

## AI usage note

AI assistance was used to help scaffold the project, draft implementation and test cases, and prepare this documentation. The candidate should review, run, understand and be able to explain every part of the submitted code, and should revise the assumptions and trade-offs above in their own words before submission, as required by the assessment brief.
