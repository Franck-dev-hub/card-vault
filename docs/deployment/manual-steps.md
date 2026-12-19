---
name: manual-steps
description: "One-off GitHub and server settings: tag ruleset, CI image, packages, old SSH access."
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
2. Before the CI first runs on a branch that moves the images under `card-vault/`, run
   `CI images` by hand on that branch.\
   The CI pulls `card-vault/ci/php`, and only that workflow builds it.
3. After the first rc tag, set the `card-vault/api`, `card-vault/frontend` and `card-vault/ml`
   packages to public, in each package's settings on GitHub.\
   The server reads the registry without an account, so it cannot see a private package.\
   Then, on the server, check that rc out in each clone (`git fetch --tags && git checkout <tag>`).\
   The agent reads the registry from the `.env` of the tag it runs: until then, it watches the old
   path and never sees the rc.
4. Once the images live under `card-vault/`, delete the packages of the old path: `ml/prod`,
   `api`, `frontend`, `ml` and `ci/php`.
5. Once the server pulls its releases, cut the old access:
   - delete the repository secrets `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY` and
     `TAILSCALE_AUTHKEY`.
   - remove the public key of the CI from `~/.ssh/authorized_keys` on the server.
   - revoke the Tailscale auth key in the Tailscale admin console.
