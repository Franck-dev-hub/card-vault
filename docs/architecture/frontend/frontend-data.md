---
name: frontend-data
description: "Angular services call the API through one HTTP service that sends the session cookie."
related:
  - frontend-structure.md
  - ../backend/session-cookie-auth.md
---

# Frontend data

Injectable Angular services for all API calls, RxJS for reactive state.\
No NgRx planned.

A central HTTP service, configured with `withCredentials`, sends the session cookie with every
request.
