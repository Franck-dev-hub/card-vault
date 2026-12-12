---
name: manual-steps
description: "One-off GitHub and server settings: tag ruleset, public packages, old SSH access removed."
related:
  - server-install.md
  - release-flow.md
---

# Manual steps

These steps are done once, by hand.

1. Before the first release, in the repository settings, add a tag ruleset on `v*`.\
   Restrict creations, updates and deletions, and put only the people who release in its bypass
   list.\
   This ruleset decides who tags: the workflows ask for no other approval.\
   It covers neither a manual run nor a re-run of `Release to prod`.\
   So the workflow runs only for the accounts listed in `deploy.yaml`, a final tag included.
2. After the first rc tag, set the `api`, `frontend` and `ml` packages to public, in each
   package's settings on GitHub.\
   The server reads the registry without an account, so it cannot see a private package.
3. Once the server pulls its releases, cut the old access:
   - delete the repository secrets `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY` and
     `TAILSCALE_AUTHKEY`.
   - remove the public key of the CI from `~/.ssh/authorized_keys` on the server.
   - revoke the Tailscale auth key in the Tailscale admin console.
