---
name: system-overview
description: "Four deployable pieces under Docker Compose, and which piece talks to which."
related:
  - stack.md
  - proxy.md
---

# System overview

- Card Vault is a monorepo with four deployable pieces orchestrated by Docker Compose.
- The frontend only talks to the API.\
  The API talks to the ML service, the TCG APIs, PostgreSQL and the two Redis instances.
- The ML service calls the API back to enrich its matches with card details.

```mermaid
flowchart LR
    User[Browser] --> Caddy[Caddy proxy]
    Caddy --> API[API: Symfony + API Platform]
    Caddy --> FE[Frontend: Angular, static]
    API --> PG[(PostgreSQL)]
    API --> RC[(redis-cache)]
    API --> RS[(redis-session)]
    API --> ML[ML: FastAPI, DINOv2 + FAISS]
    ML -. card details .-> API
    API --> TCG[TCG APIs: Pokemon TCGDex, Scryfall]
```
