---
name: game-request-flow
description: "How a catalogue request reaches a game's client through a registry fed by a tag."
related:
  - add-a-game.md
  - game-dtos.md
  - ../backend/endpoints.md
---

# Game request flow

```
request → API Platform operation (#[ApiResource] on the DTO)
        → state provider (src/State/)
        → GameClientRegistry::get($slug)
        → {Game}Client → upstream → {Game}Normaliser → DTO
```

Clients declare themselves through a tag, so adding a game touches no provider, no registry and no
routing.\
The routes are in the endpoints note.\
They answer JSON-LD by default, plain JSON through content negotiation.
