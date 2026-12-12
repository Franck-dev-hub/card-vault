---
name: game-errors
description: "Unknown game data answers 404, an upstream outage 502, detected per transport."
related:
  - add-a-game.md
  - game-sources.md
---

# Game errors

| Situation                       | Exception                       | HTTP |
|---------------------------------|---------------------------------|------|
| Unknown slug, extension or card | `GameNotFoundException`         | 404  |
| Upstream 5xx or network failure | `UpstreamNotAvailableException` | 502  |

Mapped in `config/packages/api_platform.yaml` under `exception_to_status`.\
Detection depends on the transport:

- Symfony `HttpClientInterface`: `toArray()` throws already, catch `ClientExceptionInterface`
  (4xx) then `ExceptionInterface` (the rest).
- An SDK that swallows status codes (TCGdex): wrap its PSR-18 client in
  `UpstreamAwareHttpClient`.

Beware the homonym: Symfony's `ClientExceptionInterface` means 4xx, the PSR-18 one means any
client failure.
