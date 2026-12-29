# Caybara — Habitat Care

Caybara is a responsive React dashboard concept for managing a capybara
habitat, daily care tasks, weekly activity, and habitat insights.

## Features

- Daily care checklist for forage, water, and enrichment.
- Completion progress derived from the selected care items.
- Weekly activity selector and habitat overview.
- Responsive dashboard layout and PWA metadata.
- Vite development and production build.

## Development

Requirements: Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:3000).

## Production build

```bash
npm ci
npm run build
```

Vite writes the production site to dist/. Preview it with:

```bash
npm run preview
```

## CI

The GitHub Actions workflow runs npm ci and npm run build on pushes and pull
requests, then uploads dist/ as a build artifact.

## Archived upload

Caybara-main.zip is retained as the original uploaded project snapshot. The
tracked src/, public/, and root Vite files are the canonical working source.

## Current data behavior

The care checklist and weekly selection are local React state. No backend,
account system, or persistent database is configured yet.
