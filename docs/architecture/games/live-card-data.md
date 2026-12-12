---
name: live-card-data
description: "Card data is fetched live from the sources and cached, never stored in the database."
related:
  - game-sources.md
  - known-limitations.md
  - ../../install/troubleshooting.md
---

# Fetch card data live, store none of it

Games, extensions and cards come from the source APIs (TCGdex, Scryfall): the database stores none
of the catalogue.\
Responses are cached instead, at three levels: the browser, the proxy, and a server-side cache
filled on a miss.\
A copy in a vault keeps a snapshot of its card (name, image), not a link to a catalogue row.

## Why

A local copy of the catalogue would cost a sync job and buy nothing the cache does not.\
The API only passes this data through, and the sources already serve search by name.\
The snapshot keeps the vault intact when a source renames or removes a card.

## Revisit if

- Extensions: once the catalogue cache is measured, a small local table may beat it.
- A feature needs a query the sources do not serve, such as filters across games.
