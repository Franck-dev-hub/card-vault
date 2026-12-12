---
name: session-cookie-auth
description: "Users log in to a server-side session in Redis; the browser holds only a cookie."
related:
  - cache-and-sessions.md
  - ../system/proxy.md
  - ../frontend/frontend-data.md
---

# Authenticate with a session cookie, not a JWT

Users log in to a session kept on the server, in Redis: the browser only holds a cookie that
points to it.\
Not implemented yet.\
Permissions are planned through Symfony Voters.

## Why

Deleting the session on the server logs the user out at once.\
Password reset, account deletion and bans rely on it: a JWT would stay valid until it expires.\
The frontend and the API share one domain, so the cookie goes with every request without any
cross-domain setup.

## Revisit if

- A client on another domain, such as a mobile app, calls the API and cannot hold the cookie.
- The API runs as several services that must check a user without reaching the session store.
