---
name: cache-and-sessions
description: "Two Redis instances: `redis-cache` evicts old entries, `redis-session` never does."
related:
  - session-cookie-auth.md
  - ../../install/configuration.md
---

# Cache and sessions

| Instance        | Holds                                           | Persistence | Memory policy |
|-----------------|-------------------------------------------------|-------------|---------------|
| `redis-cache`   | `cache.api` pool, Doctrine result cache in prod | none        | `allkeys-lru` |
| `redis-session` | PHP sessions                                    | AOF         | `noeviction`  |

Redis applies one memory policy per instance, hence two instances: see `docker/compose.yaml`.

Inject the pool as `CacheInterface $cacheApi`.\
Clear it with `cache:pool:clear cache.api`: in `prod` that also clears the Doctrine result cache.\
Sessions live in the other instance and survive even a `FLUSHDB`.
