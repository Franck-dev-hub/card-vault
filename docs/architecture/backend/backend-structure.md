---
name: backend-structure
description: "Where each kind of class lives under `apps/api/src/`."
related:
  - endpoints.md
  - ../games/add-a-game.md
---

# Backend structure

Layout under `apps/api/src/`:

- `Controller/`: plain Symfony controllers, no business logic (`/health`).
- `Entity/`: Doctrine entities.
- `Repository/`: Doctrine repositories.
- `State/`: API Platform state providers, one per operation family.
- `Service/`: business logic and external integrations, one folder per domain (`Service/Game/`),
  DTOs in its `Dto/` subfolder.
- `ApiResource/`: reserved for API Platform resources that are not DTOs, empty today.
