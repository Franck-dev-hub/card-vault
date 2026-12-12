---
name: cloudflare-bot-fight-mode
description: "Cloudflare fronts prod and preprod on the free plan, with Bot Fight Mode off."
related:
  - ../architecture/system/proxy.md
---

# Cloudflare without Bot Fight Mode

Visitors reach prod and preprod through Cloudflare's proxy, on the free plan.\
Its Bot Fight Mode stays off.\
Turnstile protects the forms that bots target instead.

## Why

On the free plan, no path can be exempted from the bot check.\
A bot check on `/api/*` sends the frontend an HTML page where it expects JSON, which breaks the
app.

## Revisit if

- The plan in use lets `/api/*` be exempted from the bot check.
