---
name: proxy
description: "Caddy is the single entry point: TLS, routing by path prefix, security headers, one origin."
related:
  - system-overview.md
  - ../ml/internal-ml-service.md
  - ../backend/session-cookie-auth.md
  - ../../deployment/cloudflare-bot-fight-mode.md
---

# Proxy

Caddy is the single entry point and terminates TLS.\
The FrankenPHP container embeds its own Caddy on port 8000.

## Routing (`docker/caddy/proxy.Caddyfile`)

| Prefix       | Target             | Port            |
|--------------|--------------------|-----------------|
| `/api/*`     | api (FrankenPHP)   | 8000            |
| `/bundles/*` | api (FrankenPHP)   | 8000            |
| `/ml/*`      | none, answers 404  |                 |
| `/`          | frontend (Angular) | 80, 4200 in dev |

The explicit 404 stops `/ml/*` from falling through to the Angular SPA, which would answer 200.

## Headers

Security headers on every response: `X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy`, `Strict-Transport-Security`.\
The dev proxy (`proxy.dev.Caddyfile`, HTTP only) sets the first two.

## One origin

The frontend and the API are served from the same domain, so the browser never calls another
domain, and nothing sets `Access-Control-*` headers.\
Serving the frontend from its own domain would mean adding CORS back, allowing exactly that domain
and the session cookie.
