---
name: endpoints
description: "Every API route, with its auth and whether it answers today; OpenAPI holds the details."
related:
  - backend-structure.md
  - ../games/game-request-flow.md
  - ../ml/ml-endpoints.md
---

# Endpoints

API Platform exposes the API.\
The interactive OpenAPI documentation is the canonical reference:
`http://card-vault.localhost/api/docs` in dev.

`Live` means the route answers today.\
Any endpoint added or implemented flips its row here in the same pull request.

| Method | Path                                             | Auth | Status  | Purpose                          |
|--------|--------------------------------------------------|------|---------|----------------------------------|
| GET    | /health                                          | No   | Live    | Liveness check                   |
| GET    | /api/games                                       | No   | Live    | List games                       |
| GET    | /api/games/{slug}/extensions                     | No   | Live    | List a game's extensions         |
| GET    | /api/games/{slug}/extensions/{extensionId}/cards | No   | Live    | List an extension's cards        |
| GET    | /api/games/{slug}/cards/{cardId}                 | No   | Live    | Get a single card                |
| POST   | /api/register                                    | No   | Planned | Create an account                |
| POST   | /api/login                                       | No   | Planned | Start a session                  |
| POST   | /api/logout                                      | Yes  | Planned | Destroy the session              |
| GET    | /api/me                                          | Yes  | Planned | Get the connected user           |
| GET    | /api/vault                                       | Yes  | Planned | List the vault's copies          |
| POST   | /api/vault                                       | Yes  | Planned | Add a copy                       |
| PATCH  | /api/vault/{id}                                  | Yes  | Planned | Update a copy                    |
| DELETE | /api/vault/{id}                                  | Yes  | Planned | Remove a copy                    |
| GET    | /api/vault/stats                                 | Yes  | Planned | Vault statistics                 |
| GET    | /api/vault/recent                                | Yes  | Planned | Recently added copies            |
| GET    | /api/dashboard                                   | Yes  | Planned | Dashboard data                   |
| POST   | /api/scan                                        | Yes  | Planned | Proxy an image to the ML service |
