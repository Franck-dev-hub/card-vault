---
name: server-install
description: "Install the pull deploy agent on a prod or preprod machine, as a launchd LaunchAgent."
related:
  - release-flow.md
  - manual-steps.md
  - operate.md
---

# Install on a server

Only once prod replaces the current site: the prod stack publishes ports 80 and 443.\
A machine runs one environment, as both stacks share the project name and port 80.

1. Clone the repository into `~/Server/card-vault`, and create `.env.prod.local` there
   (`.env.preprod.local` on the preprod machine).
2. Create a Telegram bot with @BotFather, then write its token and the chat id in
   `~/.config/card-vault-deploy/env`, readable by you only (`chmod 600`):

   ```
   TELEGRAM_BOT_TOKEN=<token>
   TELEGRAM_CHAT_ID=<chat id>
   ```

3. Write the agent:

   ```bash
   sed "s|__HOME__|$HOME|g" docker/deploy/fr.card-vault.deploy.plist \
     > ~/Library/LaunchAgents/fr.card-vault.deploy.plist
   ```

   On the preprod machine, set `CARD_VAULT_ENV` to `preprod` in the written file.
4. Load it:

   ```bash
   launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/fr.card-vault.deploy.plist
   ```

It runs as a LaunchAgent, in the session of the user who runs OrbStack: no `sudo`.
