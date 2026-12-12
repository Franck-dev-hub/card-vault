---
name: add-a-game
description: "Steps to plug in a new card game: a tagged client, a normaliser, an entry in games.json."
related:
  - game-request-flow.md
  - game-errors.md
  - game-dtos.md
  - game-sources.md
---

# Add a game

Implement `GameClientInterface`:

```php
public function listExtensions(): array;               // Extension[]
public function listCards(string $extensionId): array; // Card[]
public function getCard(string $cardId): Card;         // upstream ids are self-sufficient
```

1. Create `src/Service/Game/{Game}/` with a client and a normaliser.
2. Tag the client with `#[AutoconfigureTag('app.game_client', ['slug' => '{slug}'])]`.
3. Surface outages as `UpstreamNotAvailableException`, see the game errors note.\
   Declare a scoped client under `framework.http_client.scoped_clients` for a plain HTTP source
   (`scryfall.client`, injected as `$scryfallClient`), or a factory for an SDK (`TcgdexFactory`).
4. Add the game to `apps/api/resources/games.json`.
5. Update the games table in the [README](../../../README.md#features).

Routes, serialisation and OpenAPI documentation come from the shared providers.

Test the normaliser against a payload captured upstream, and the client with `MockHttpClient`:
nominal case, upstream 404, upstream 5xx.
