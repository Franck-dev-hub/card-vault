# Architecture

How the system is built, one folder per layer.

- [system/](system/index.md): The four pieces, their tools and the proxy in front. Open before
  touching Compose, the proxy or a flow across services.
- [backend/](backend/index.md): The API: REST endpoints, auth, vault domain, integration hub. Open
  before working in `apps/api/`.
- [games/](games/index.md): How card games plug into the API, and their limits. Open before touching
  a game client or adding a game.
- [frontend/](frontend/index.md): The SPA: standalone components, lazy-loaded routes, one build per
  language. Open before working in `apps/frontend/`.
- [ml/](ml/index.md): Card recognition by image similarity (DINOv2 + FAISS). Open before working in
  `apps/ml/`.
