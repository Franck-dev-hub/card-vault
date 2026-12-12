# Backend

The API: REST endpoints, auth, vault domain, integration hub.

- [endpoints](endpoints.md): Every API route, with its auth and whether it answers today; OpenAPI
  holds the details. Open before adding or changing a route.
- [backend-structure](backend-structure.md): Where each kind of class lives under `apps/api/src/`.
  Open before creating a class in `apps/api/src/`.
- [session-cookie-auth](session-cookie-auth.md): Users log in to a server-side session in Redis; the
  browser holds only a cookie. Open before working on login or permissions.
- [cache-and-sessions](cache-and-sessions.md): Two Redis instances: `redis-cache` evicts old
  entries, `redis-session` never does. Open before caching data or touching Redis.
- [database](database.md): PostgreSQL with Doctrine Migrations, no fixtures yet. Open before
  changing an entity.
