---
name: internal-ml-service
description: "Only the API reaches the ML service: no public port, and the proxy answers 404 on `/ml/*`."
related:
  - ml-endpoints.md
  - photos-never-stored.md
  - ../system/proxy.md
  - ../backend/endpoints.md
---

# Keep the ML service internal

The ML service recognises cards: given a photo of a card, it finds the closest cards in the
catalogue.\
Only the API calls it, at `http://ml:5000` on the Docker network, from the planned `/api/scan`
endpoint.\
It publishes no port, and the public proxy answers 404 on `/ml/*`.

## Why

Every scan goes through the API's authentication and rate limiting.\
An exposed ML service would let anyone bypass both.

## Revisit if

- The ML service gets its own authentication and rate limiting, so the API hop protects nothing.
- The API hop becomes the measured bottleneck of a scan.
