---
name: frontend-structure
description: "Intended layout of `apps/frontend/src/app/` and its lazy-loaded, guarded routes."
related:
  - frontend-data.md
  - one-build-per-language.md
---

# Frontend structure

Nothing is built yet beyond the Angular shell.\
This note describes the intended design.

Layout under `apps/frontend/src/app/`:

- `core/`: cross-cutting concerns (HTTP client, auth guard, environment).
- `features/`: one folder of standalone components per feature, one lazy-loaded route per
  feature.
- `shared/`: reusable UI components and services.

Each feature route is protected by an auth guard that checks the session.
