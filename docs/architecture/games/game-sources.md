---
name: game-sources
description: "Each game's source API, its client, and what loading one extension costs."
related:
  - live-card-data.md
  - known-limitations.md
---

# Game sources

| Game    | Source            | Client                | Cost of one extension                      |
|---------|-------------------|-----------------------|--------------------------------------------|
| Pokémon | TCGdex v2, no key | `tcgdex/sdk`          | one call per card                          |
| Magic   | Scryfall, no key  | Symfony scoped client | one call per 175 cards, follow `next_page` |
