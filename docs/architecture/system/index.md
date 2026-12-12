# System

The four pieces, their tools and the proxy in front.

- [system-overview](system-overview.md): Four deployable pieces under Docker Compose, and which
  piece talks to which. Open before a change that crosses services.
- [stack](stack.md): The tools of each layer, with their tests and checks, as badges. Open before
  adding a tool.
- [proxy](proxy.md): Caddy is the single entry point: TLS, routing by path prefix, security headers,
  one origin. Open before changing a route, a header or a domain.
