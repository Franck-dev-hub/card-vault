---
name: one-build-per-language
description: "The frontend is translated at build time: one complete site per language, under its own path."
related:
  - frontend-structure.md
  - ../system/proxy.md
---

# Translate the frontend at build time, one build per language

The frontend is translated when it is built, with `@angular/localize`.\
Each language is a complete site of its own, served under its own path (`/fr/`, `/en/`).\
Switching language opens the other site, so the page reloads.\
Every visible string is marked `i18n` or `$localize`.\
Each new language adds a build to CI and a path to the proxy.

## Why

Search engines can only index each language if it has its own URL.\
It is also part of Angular, and adds nothing for the visitor to download.

- A runtime library (ngx-translate, Transloco): switches without a reload, but ships every
  dictionary to the browser and serves every language from one URL.
- A hand-rolled dictionary: the same runtime cost, plus the tooling to maintain.

## Revisit if

- Every translated page sits behind login, so no search engine indexes it.
- The number of languages makes one build each too slow for CI.
