---
name: known-limitations
description: "Gaps of the game integrations today: call cost, double faces, currency, Scryfall etiquette."
related:
  - game-sources.md
  - live-card-data.md
---

# Known limitations

- `listCards()` costs one call per card on Pokémon, until a catalogue cache.
- Magic double-faced cards expose the front face only.
- Prices are EUR only.
- Scryfall calls send no User-Agent and are not rate-limited.
