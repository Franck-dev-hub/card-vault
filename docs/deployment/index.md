# Deployment

How a version reaches preprod and prod, and how to run the servers.

- [release-flow](release-flow.md): A version ships by tags: an rc tag builds the images once, the
  final tag sends them to prod. Open before changing how a version ships.
- [release-a-version](release-a-version.md): Steps to ship a version: cut `release/X.Y.Z`, tag rc
  for preprod, then the final tag. Open before cutting a release.
- [roll-back](roll-back.md): Roll prod back to an earlier final tag, restoring the database dump
  first if needed. Open before rolling prod back.
- [server-install](server-install.md): Install the pull deploy agent on a prod or preprod machine,
  as a launchd LaunchAgent. Open before setting up a server.
- [manual-steps](manual-steps.md): One-off GitHub and server settings: tag ruleset, public packages,
  old SSH access removed. Open before the first release or a new server.
- [operate](operate.md): Daily commands for the deploy agent on a server: log, dry run, dumps,
  retry, stop. Open before checking or retrying a deploy on a server.
- [cloudflare-bot-fight-mode](cloudflare-bot-fight-mode.md): Cloudflare fronts prod and preprod on
  the free plan, with Bot Fight Mode off. Open before changing a Cloudflare setting.
