---
name: game-dtos
description: "Catalogue DTOs are identical across games: prefixed `cardId`, genid extensions, prices."
related:
  - game-request-flow.md
  - add-a-game.md
---

# Game DTOs

Plain readonly classes in `apps/api/src/Service/Game/Dto/`, no Doctrine mapping, identical across
games so the frontend never branches on the game.\
Their fields are in the OpenAPI documentation.

`cardId` is prefixed (`pokemon-base1-1`, `magic-{uuid}`) to stay unique across games.\
The single card route accepts that form and strips the prefix before calling upstream, so a
`cardId` read from a list is usable as is.

Extensions have no single-item route, so they carry anonymous `genid` IRIs.

A `PriceSet` exists only when the source has a price, hence `avg` is always set.\
`low` and `trend` are `null` when the source does not track them at all (Scryfall) and `0.0` when
it does but has no value for that card (Cardmarket).
