# Games

How card games plug into the API, and their limits.

- [game-request-flow](game-request-flow.md): How a catalogue request reaches a game's client through
  a registry fed by a tag. Open before touching a provider or the registry.
- [game-dtos](game-dtos.md): Catalogue DTOs are identical across games: prefixed `cardId`, genid
  extensions, prices. Open before changing a catalogue DTO.
- [game-errors](game-errors.md): Unknown game data answers 404, an upstream outage 502, detected per
  transport. Open before handling an upstream failure.
- [add-a-game](add-a-game.md): Steps to plug in a new card game: a tagged client, a normaliser, an
  entry in games.json. Open before adding a game.
- [game-sources](game-sources.md): Each game's source API, its client, and what loading one
  extension costs. Open before calling a source API.
- [known-limitations](known-limitations.md): Gaps of the game integrations today: call cost, double
  faces, currency, Scryfall etiquette. Open before reporting a gap in a game.
- [live-card-data](live-card-data.md): Card data is fetched live from the sources and cached, never
  stored in the database. Open before storing catalogue data.
